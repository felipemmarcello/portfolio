/**
 * Public-safe profile metadata committed to the open-source repository.
 * Personal e-mail and WhatsApp number are NEVER committed here — they are
 * loaded on demand via `/api/contact` from Cloudflare Worker Secrets.
 */
export const PUBLIC_PROFILE = {
  name: 'Felipe Moraes',
  fullName: 'Felipe Moraes Marcello',
  githubUsername: 'felipemmarcello',
  githubUrl: 'https://github.com/felipemmarcello',
  linkedinUrl: 'https://www.linkedin.com/in/felipe-moraes-marcello/',
  city: 'Sorocaba, SP',
  countryPt: 'Brasil',
  countryEn: 'Brazil',
  graduationYear: '2024',
  university: 'UniFacens',
  docCode: 'DOC-FM-2026',
} as const;
