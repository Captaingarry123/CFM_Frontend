/**
 * Wraps a screen so that it is only drawn once the workspace has loaded.
 *
 * WHY: every screen needs the same loading message, the same error with a retry,
 * and the same warning when it shows sample data. Screens can then rely on the
 * data being there.
 */
import React from 'react';
import { Button, Card, Note, Notice, Paragraph, Screen } from '../../components/risk/parts';
import { useWorkspace } from '../../components/risk/workspaceContext';

/**
 * `needs` names the data a screen is useless without; see NOT_CONNECTED in riskApi.js.
 * `Fallback` replaces the error on a screen that can still show something without the workspace.
 */
export function withWorkspaceState(ScreenComponent, { title, needs, Fallback } = {}) {
  return function WorkspaceScreen(props) {
    const { model, loadError, isSample, reload } = useWorkspace();

    if (!model && loadError && Fallback) return <Fallback />;

    if (!model) {
      return (
        <Screen title={title}>
          {loadError ? (
            <Card>
              <Paragraph>{loadError}</Paragraph>
              <Button onClick={reload}>Try again</Button>
            </Card>
          ) : (
            <Note>Loading…</Note>
          )}
        </Screen>
      );
    }

    if (needs && !model.has(needs)) {
      return (
        <Screen title={title}>
          <Card title="Not connected yet">
            <Paragraph>The new backend does not have this data yet. The screen is ready and fills in once it is connected.</Paragraph>
          </Card>
        </Screen>
      );
    }

    return (
      <>
        {isSample ? (
          <Notice tone="warning">Sample data, not live. Nothing you do here is saved.</Notice>
        ) : null}
        {loadError ? (
          <Notice tone="danger">
            The latest figures could not be loaded, so this may be out of date. <Button small onClick={reload}>Try again</Button>
          </Notice>
        ) : null}
        <ScreenComponent {...props} />
      </>
    );
  };
}
