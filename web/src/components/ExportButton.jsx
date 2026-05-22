function ExportButton({ submissions }) {
  const timestamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');

  function downloadFile(content, type, filename) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  function downloadJson() {
    downloadFile(
      JSON.stringify(submissions, null, 2),
      'application/json',
      `anketa-export-${timestamp}.json`
    );
  }

  function escapeCsv(value) {
    const text = String(value ?? '');
    return `"${text.replace(/"/g, '""')}"`;
  }

  function downloadCsv() {
    const headers = [
      'ID',
      'Data',
      'Emri',
      'Shenime vendndodhjeje',
      'Pergjigja 1',
      'Pergjigja 2',
      'Latitude',
      'Longitude',
      'Ka foto',
    ];

    const rows = submissions.map((submission) => [
      submission.id,
      submission.createdAt,
      submission.respondent,
      submission.locationNotes,
      submission.answers?.question1,
      submission.answers?.question2,
      submission.gps?.latitude,
      submission.gps?.longitude,
      submission.photo ? 'Po' : 'Jo',
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCsv).join(','))
      .join('\n');

    downloadFile(csv, 'text/csv;charset=utf-8', `anketa-export-${timestamp}.csv`);
  }

  return (
    <div className="export-actions">
      <button type="button" className="export-button" onClick={downloadJson} disabled={!submissions.length}>
        Eksporto JSON
      </button>
      <button type="button" className="export-button secondary-button" onClick={downloadCsv} disabled={!submissions.length}>
        Eksporto CSV
      </button>
    </div>
  );
}

export default ExportButton;
