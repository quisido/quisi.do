const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  'content-security-policy': "frame-ancestors 'none';",
  'strict-transport-security': 'max-age=31536000; includeSubDomains; preload',
  'x-frame-options': 'DENY',
};

const NOSNIFF_HEADERS: Readonly<Record<string, string>> = {
  'x-content-type-options': 'nosniff',
};

export { NOSNIFF_HEADERS, SECURITY_HEADERS };
