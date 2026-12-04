/**
 * AppErrorBoundary
 *
 * WHY: Before this existed, any render error anywhere turned the whole app into
 * a blank white page and nothing was recorded. This boundary catches the error,
 * shows a recovery screen, and reports it to Sentry tagged with the portal.
 *
 * HOW: wraps the routes in App.js and reads the current path from the router.
 * When the path changes after an error, the error is cleared, so one broken
 * screen doesn't lock the user out of the rest of the portal. We deliberately
 * do NOT remount children on every navigation (no `key={path}`): that would
 * throw away screen state and re-fetch data on every click.
 */
import React from 'react';
import { useLocation } from 'react-router-dom';
import { Sentry, portalFromPath } from '../../observability/sentry';

class Boundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null, eventId: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // Sentry.captureException is a no-op when Sentry was not initialised.
    const eventId = Sentry.withScope((scope) => {
      scope.setTag('portal', portalFromPath(this.props.path));
      scope.setExtra('componentStack', info?.componentStack);
      return Sentry.captureException(error);
    });
    this.setState({ eventId: eventId || null });
    if (process.env.NODE_ENV !== 'production') {
      // Keep the full error visible in the dev console.
      // eslint-disable-next-line no-console
      console.error('[AppErrorBoundary]', error, info?.componentStack);
    }
  }

  componentDidUpdate(prevProps) {
    if (this.state.error && prevProps.path !== this.props.path) {
      this.setState({ error: null, eventId: null });
    }
  }

  render() {
    const { error, eventId } = this.state;
    if (!error) return this.props.children;
    return (
      <div role="alert" style={{ padding: '48px 24px', maxWidth: 560, margin: '0 auto' }}>
        <h1 style={{ fontSize: 20, marginBottom: 8 }}>Something went wrong on this screen</h1>
        <p style={{ color: '#475569', marginBottom: 16 }}>
          The error has been recorded. Try again, or go back and use another screen.
        </p>
        {eventId ? (
          <p style={{ color: '#64748b', fontSize: 13, marginBottom: 16 }}>
            Reference for support: <code>{eventId}</code>
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => this.setState({ error: null, eventId: null })}
          style={{ padding: '8px 16px', borderRadius: 6, border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}
        >
          Try again
        </button>
      </div>
    );
  }
}

const AppErrorBoundary = ({ children }) => {
  const { pathname } = useLocation();
  return <Boundary path={pathname}>{children}</Boundary>;
};

export default AppErrorBoundary;
