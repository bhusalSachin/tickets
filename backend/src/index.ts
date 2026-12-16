import express from 'express';
import router from './routes';
import { pool } from './db';

const app = express();
app.use(express.json());

app.use('/api', router);

const PORT = process.env.PORT || 3001;

pool.query('SELECT 1', (err) => {
  if (err) {
    console.error('Database connection failed:', err);
    process.exit(1);
  }
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});