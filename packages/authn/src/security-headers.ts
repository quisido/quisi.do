const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  'content-security-policy': "frame-ancestors 'none';",
  'strict-transport-security': 'max-age=31536000; includeSubDomains; preload',
  'x-frame-options': 'DENY',
};

export const NOSNIFF_HEADERS: Readonly<Record<string, string>> = {
  'x-content-type-options': 'nosniff',
};

export default SECURITY_HEADERS;
