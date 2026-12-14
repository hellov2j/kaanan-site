import express from 'express';
import { appendFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateEnquiry } from './enquiry.js';

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, '..', 'dist');
const store = join(here, 'data', 'enquiries.jsonl');
const app = express();

app.disable('x-powered-by');
app.use('/api', express.json({ limit: '10kb' }));

app.post('/api/enquiry', async (req, res) => {
  const r = validateEnquiry(req.body);
  if (!r.ok) return res.status(400).json({ errors: r.errors });
  await mkdir(dirname(store), { recursive: true });
  await appendFile(store, JSON.stringify({ ...r.value, at: new Date().toISOString() }) + '\n');
  res.status(201).json({ ok: true });
});

app.use('/api', (err, _req, res, _next) => {
  const status = err.type === 'entity.too.large' ? 413 : 400;
  res.status(status).json({ errors: { form: status === 413 ? 'Message too large.' : 'Invalid request.' } });
});

app.use(express.static(dist, { maxAge: '7d', index: false }));
app.get('*', (_req, res) => res.sendFile(join(dist, 'index.html')));

const port = Number(process.env.PORT) || 8787;
app.listen(port, () => console.log(`Kaanan server on http://localhost:${port}`));
