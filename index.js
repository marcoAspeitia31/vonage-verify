import dotenv from 'dotenv';
import { startApp } from './src/app.js';
import { validateEnv } from './src/config/validateEnv.js';

dotenv.config();

try {
  validateEnv();
} catch (err) {
  console.error('[Config] Environment validation failed:', err.message);
  process.exit(1);
}

startApp();