import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

function useOfflineSync(pending, setPending, setSynced, setStatus) {
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    function updateOnline() {
      setOnline(navigator.onLine);
    }

    window.addEventListener('online', updateOnline);
    window.addEventListener('offline', updateOnline);
    return () => {
      window.removeEventListener('online', updateOnline);
      window.removeEventListener('offline', updateOnline);
    };
  }, []);

  useEffect(() => {
    async function syncPending() {
      if (!online || !pending?.length) {
        setStatus(online ? 'Nuk ka anketa në pritje.' : 'Offline, duke pritur lidhjen.');
        return;
      }

      setStatus('Duke sinkronizuar anketat...');
      const toSync = [...pending];
      const successful = [];

      for (const item of toSync) {
        try {
          const response = await fetch(`${API_URL}/submissions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item),
          });

          if (!response.ok) {
            throw new Error('Upload failed');
          }
          successful.push(item.id);
        } catch (error) {
          console.error('Sync failed for item', item.id, error);
          setStatus('Sinkronizimi dështoi pjesërisht. Do të provohet përsëri më vonë.');
          return;
        }
      }

      if (successful.length) {
        setPending((current) => {
          const syncedItems = current.filter((item) => successful.includes(item.id));
          setSynced((prev) => [...prev, ...syncedItems]);
          return current.filter((item) => !successful.includes(item.id));
        });
        setStatus(`U sinkronizuan ${successful.length} anketa.`);
      }
    }

    syncPending();
  }, [online, pending, setPending, setSynced, setStatus]);

  return online;
}

export default useOfflineSync;
