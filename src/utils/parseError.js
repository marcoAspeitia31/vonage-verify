const STATUS_MAP = {
  E400: 400,
  E403: 403,
  E422: 422,
  E429: 429,
  E500: 500,
  S001: 502,
  S002: 400,
  S500: 503,
  V001: 400,
  V002: 400,
}

const PROVIDER_SAFE_MESSAGES = {
  V001: 'Verification could not be started',
  V002: 'Incorrect or expired code',
  S001: 'SMS sending error',
}

/**
 * Parse an error message in the format "[E400] Error Message"
 *
 * @param {Error|string} err - Error object or raw error message
 * 
 * @returns {{ code: string|null, message: string, statusCode: number }}
 */
export function parseError(err) {
  const rawMessage = typeof err === 'string' ? err : err.message || 'Unknown error'

  const match = rawMessage.match(/^\[([A-Z0-9]+)\]\s*(.*)$/)

  if (match) {
    const code = match[1]
    const message = PROVIDER_SAFE_MESSAGES[code] ?? (match[2] || 'Unknown error')
    const statusCode = STATUS_MAP[code] ?? 500

    return { code, message, statusCode }
  }

  return {
    code: null,
    message: rawMessage,
    statusCode: 500,
  }
}
