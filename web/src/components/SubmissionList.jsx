const answerLabels = {
  yes: 'Po',
  no: 'Jo',
  needs_review: 'Ka nevojë për shqyrtim',
};

function SubmissionList({ submissions }) {
  if (!submissions.length) {
    return (
      <section className="submission-list">
        <div className="section-title">
          <div>
            <h2>Anketa në pritje</h2>
            <p>Nuk ka ende anketa të regjistruara.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="submission-list">
      <div className="section-title">
        <div>
          <h2>Anketa në pritje</h2>
          <p>{submissions.length} anketa presin sinkronizimin.</p>
        </div>
      </div>
      <ul>
        {submissions.map((submission) => (
          <li key={submission.id}>
            <div className="submission-meta">
              <strong>{submission.respondent || 'Anonim'}</strong>
              <span>{new Date(submission.createdAt).toLocaleString()}</span>
            </div>
            <div>Shënime për vendndodhjen: {submission.locationNotes || 'Asnjë'}</div>
            <div>GPS: {submission.gps.latitude}, {submission.gps.longitude}</div>
            <div>Përgjigja 1: {answerLabels[submission.answers.question1] || submission.answers.question1}</div>
            <div>Përgjigja 2: {submission.answers.question2 || 'Asnjë'}</div>
            {submission.photo && <img className="photo-preview" src={submission.photo} alt="Foto e anketës" />}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default SubmissionList;
