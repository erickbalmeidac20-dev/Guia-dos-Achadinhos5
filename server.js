import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.static(__dirname));

app.get('*', (req, res) => {
  const indexPath = path.join(__dirname, 'index.html');
  let content = fs.readFileSync(indexPath, 'utf8');
  
  // Inject environment variables
  const envVars = {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY || ""
  };
  content = content.replace('<!-- ENV_VARS -->', `<script>window.ENV = ${JSON.stringify(envVars)};</script>`);
  
  res.send(content);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
