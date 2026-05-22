const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;
const dataFile = path.join(__dirname, 'data', 'submissions.json');

app.use(cors());
app.use(express.json({ limit: '20mb' }));

function ensureDataDir() {
  const dir = path.dirname(dataFile);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify([]));
}

function readSubmissions() {
  ensureDataDir();
  const raw = fs.readFileSync(dataFile, 'utf8');
  return JSON.parse(raw || '[]');
}

function writeSubmissions(submissions) {
  ensureDataDir();
  fs.writeFileSync(dataFile, JSON.stringify(submissions, null, 2));
}

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/submissions', (req, res) => {
  const submissions = readSubmissions();
  res.json(submissions);
});

app.post('/submissions', (req, res) => {
  const submission = req.body;
  if (!submission || !submission.id) {
    return res.status(400).json({ error: 'Submission must include id.' });
  }

  const submissions = readSubmissions();
  submissions.push({ ...submission, receivedAt: new Date().toISOString() });
  writeSubmissions(submissions);

  res.status(201).json({ success: true, submission });
});

app.listen(PORT, () => {
  console.log(`Field collector API listening on port ${PORT}`);
});
