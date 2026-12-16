import { useEffect, useState } from 'react';
import { hasLiffId, initLiff } from '../utils/liffClient.js';

export function useLiff() {
  const [liff, setLiff] = useState(() => ({ status: hasLiffId() ? 'pending' : 'ready', mode: 'local' }));

  useEffect(() => {
    let alive = true;
    initLiff().then((result) => {
      if (alive) setLiff({ status: 'ready', ...result });
    });
    return () => {
      alive = false;
    };
  }, []);

  return liff;
}
