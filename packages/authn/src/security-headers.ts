const SECURITY_HEADERS = {
  'content-security-policy': "frame-ancestors 'none';",
  'strict-transport-security': 'max-age=31536000; includeSubDomains; preload',
  'x-frame-options': 'DENY',
} as const;

const NOSNIFF_HEADERS = { 'x-content-type-options': 'nosniff' } as const;

export { NOSNIFF_HEADERS, SECURITY_HEADERS };
