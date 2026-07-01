const REQUIRED_ENV_VARS = [
  'VONAGE_API_KEY',
  'VONAGE_API_SECRET',
  'MONGO_URI',
  'CORS_ORIGINS',
  'BASIC_AUTH_USER',
  'BASIC_AUTH_PASS',
];

const INSECURE_VALUES = new Set([
  'tu_api_key',
  'tu_api_secret',
  'tu_clave',
  'tu_secreto',
  'admin',
  'admin123',
  'changeme',
  'change_me_vonage_api_key',
  'change_me_vonage_api_secret',
  'change_me_mongo_uri',
  'change_me_cors_origins',
  'change_me_basic_auth_user',
  'change_me_basic_auth_password',
]);

function isInsecureValue(value) {
  const normalized = value.trim().toLowerCase();

  if (!normalized) {
    return true;
  }

  if (INSECURE_VALUES.has(normalized)) {
    return true;
  }

  return normalized.startsWith('change_me');
}

/**
 * Validates required environment variables before the app starts.
 *
 * @throws {Error} If a required variable is missing or uses an insecure placeholder
 */
export function validateEnv() {
  const missing = REQUIRED_ENV_VARS.filter((key) => !process.env[key]?.trim());

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}`
    );
  }

  const insecure = REQUIRED_ENV_VARS.filter((key) =>
    isInsecureValue(process.env[key])
  );

  if (insecure.length > 0) {
    throw new Error(
      `Insecure placeholder values detected for: ${insecure.join(', ')}. Update your .env file.`
    );
  }
}
