import { useEffect, useState } from 'react';

const defaultValues = {
  respondent: '',
  locationNotes: '',
  question1: '',
  question2: '',
};

function SurveyForm({ onSave }) {
  const [form, setForm] = useState(defaultValues);
  const [photo, setPhoto] = useState(null);
  const [gps, setGps] = useState({ latitude: '', longitude: '' });
  const [message, setMessage] = useState('Gati për të regjistruar anketën.');

  useEffect(() => {
    if (!navigator.geolocation) {
      setMessage('Gjeolokacioni nuk është i disponueshëm në këtë shfletues.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setGps({
          latitude: position.coords.latitude.toFixed(6),
          longitude: position.coords.longitude.toFixed(6),
        });
      },
      () => {
        setMessage('Nuk mund të merret vendndodhja GPS.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handlePhotoChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const submission = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: new Date().toISOString(),
      respondent: form.respondent,
      locationNotes: form.locationNotes,
      answers: {
        question1: form.question1,
        question2: form.question2,
      },
      gps,
      photo,
    };

    onSave(submission);
    setForm(defaultValues);
    setPhoto(null);
    setMessage('Anketa u ruajt lokalisht. Do të sinkronizohet kur të ketë internet.');
  }

  return (
    <section className="survey-card">
      <div className="section-title">
        <div>
          <h2>Anketë e Re</h2>
          <p>{message}</p>
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Emri i të anketuarit
            <input name="respondent" value={form.respondent} onChange={updateField} required />
          </label>

          <label>
            Pyetja 1: A është gjendja e pranueshme?
            <select name="question1" value={form.question1} onChange={updateField} required>
              <option value="">Zgjidh</option>
              <option value="yes">Po</option>
              <option value="no">Jo</option>
              <option value="needs_review">Ka nevojë për shqyrtim</option>
            </select>
          </label>
        </div>

        <label>
          Shënime për vendndodhjen
          <textarea name="locationNotes" value={form.locationNotes} onChange={updateField} rows="3" />
        </label>

        <label>
          Pyetja 2: Shënime / komente
          <textarea name="question2" value={form.question2} onChange={updateField} rows="3" />
        </label>

        <label>
          Bashkëngjit foto
          <input type="file" accept="image/*" onChange={handlePhotoChange} />
        </label>
        {photo && <img className="photo-preview form-photo-preview" src={photo} alt="Foto e zgjedhur" />}

        <div className="gps-row">
          <div>
            <label>
              Gjerësia gjeografike
              <input value={gps.latitude} readOnly />
            </label>
          </div>
          <div>
            <label>
              Gjatësia gjeografike
              <input value={gps.longitude} readOnly />
            </label>
          </div>
        </div>

        <button type="submit">Ruaj Anketën</button>
      </form>
    </section>
  );
}

export default SurveyForm;
