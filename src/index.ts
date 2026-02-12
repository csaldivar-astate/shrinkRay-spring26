import 'dotenv/config'; // Load environment variables
import express from 'express';
import { getUrl } from './controllers/urlController.js';

const app = express();

app.get('/urls/:shortCode', getUrl);

app.listen(process.env.PORT, () => {
  console.log(`Listening on http://localhost:${process.env.PORT}`);
});
