import { useEffect, useState } from 'react';
import { api } from '../utils/api';
import { getSocket, subscribeToDemoLogin } from '../services/socket';
import {
  applyDemoLoginPayload,
  getDemoLoginStatus,
  subscribeDemoLoginStore,
} from '../stores/demoLoginStore';

async function fetchDemoLoginStatus() {
  const { data } = await api.get('/demo-login/status', {
    params: { t: Date.now() },
    headers: { 'Cache-Control': 'no-store', Pragma: 'no-cache' },
  });
  applyDemoLoginPayload(data, { broadcast: false });
}

export default function useDemoLoginMode() {
  const [status, setStatus] = useState(getDemoLoginStatus);

  useEffect(() => subscribeDemoLoginStore(setStatus), []);

  useEffect(() => {
    let cancelled = false;
    const pull = () => {
      fetchDemoLoginStatus().catch(() => {
        if (!cancelled) applyDemoLoginPayload({ enabled: false }, { broadcast: false });
      });
    };

    pull();
    const poll = window.setInterval(pull, 1000);
    const unsubscribeSocket = subscribeToDemoLogin((payload) => {
      applyDemoLoginPayload(payload, { broadcast: true });
    });

    const socket = getSocket();
    const onConnect = () => {
      socket.emit('demo_login:get');
      pull();
    };
    socket.on('connect', onConnect);
    if (socket.connected) onConnect();

    return () => {
      cancelled = true;
      window.clearInterval(poll);
      unsubscribeSocket();
      socket.off('connect', onConnect);
    };
  }, []);

  return status;
}

export { applyDemoLoginPayload };
