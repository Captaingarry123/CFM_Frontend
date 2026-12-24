/**
 * The Live Inbox as a screen of the rank portals.
 *
 * WHY it is only drawn while open: these portals keep every screen mounted and
 * hide the others. A hidden inbox would keep asking the server for news.
 */
import React from 'react';
import LiveInboxScreen from '../../../../features/inbox/LiveInboxScreen';
import PortalScreen from './PortalScreen';

export default function PortalInboxScreen({ activeScreen }) {
  return (
    <PortalScreen id="s-inbox" screenId="s-inbox" activeScreen={activeScreen}>
      {activeScreen === 's-inbox' ? <LiveInboxScreen /> : null}
    </PortalScreen>
  );
}
