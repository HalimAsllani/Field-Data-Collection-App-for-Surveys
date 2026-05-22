import { useEffect, useMemo, useState } from 'react';
import SurveyForm from './components/SurveyForm';
import SubmissionList from './components/SubmissionList';
import ExportButton from './components/ExportButton';
import useOfflineSync from './hooks/useOfflineSync';

const STORAGE_KEY = 'field-collector-pending-submissions';

function App() {
  const [pending, setPending] = useState(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [synced, setSynced] = useState([]);
  const [status, setStatus] = useState('gati');

  const online = useOfflineSync(pending, setPending, setSynced, setStatus);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pending));
  }, [pending]);

  const summary = useMemo(() => ({
    pending: pending.length,
    synced: synced.length,
    online,
  }), [pending.length, synced.length, online]);

  function addSubmission(submission) {
    setPending((items) => [submission, ...items]);
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <span className="app-badge">Offline first</span>
          <h1>Mbledhësi i Anketave në Terren</h1>
          <p>Ruajtje offline me foto, GPS dhe sinkronizim kur ka internet.</p>
        </div>
      </header>

      <section className="status-panel">
        <div className="status-item">
          <span>Lidhja</span>
          <strong className={online ? 'status-online' : 'status-offline'}>{online ? 'Online' : 'Offline'}</strong>
        </div>
        <div className="status-item">
          <span>Anketa në pritje</span>
          <strong>{summary.pending}</strong>
        </div>
        <div className="status-item">
          <span>Të sinkronizuara</span>
          <strong>{summary.synced}</strong>
        </div>
        <div className="status-item status-wide">
          <span>Statusi</span>
          <strong>{status}</strong>
        </div>
      </section>

      <main>
        <SurveyForm onSave={addSubmission} />
        <SubmissionList submissions={pending} />
      </main>

      <footer>
        <ExportButton submissions={pending} />
        <small>Përdore aplikacionin offline dhe ai sinkronizohet automatikisht kur rikthehet lidhja.</small>
      </footer>
    </div>
  );
}

export default App;
