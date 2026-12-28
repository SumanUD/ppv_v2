/**
 * PPV client list shown in the ClientLogos section. Logos were taken from
 * each client's own website and live in /public/clients/.
 * A client without `logo` renders as a text wordmark.
 */
export interface Client {
  name: string;
  url?: string;
  logo?: string;
  /** Show the name beside the logo (for icon-only marks). */
  showName?: boolean;
}

export const clients: Client[] = [
  { name: 'Srimanta Sankardeva Hospital', logo: '/clients/sshri.webp' },
  { name: 'Conacent', url: 'https://www.conacent.com/', logo: '/clients/conacent.webp' },
  { name: 'AltiEdge', url: 'https://www.altiedge.com/', logo: '/clients/altiedge.webp', showName: true },
  { name: 'Threadeo', url: 'https://threadeo.com/', logo: '/clients/threadeo.webp' },
  { name: 'Praeco', url: 'http://praeco.net/', logo: '/clients/praeco.webp' },
  { name: 'Living Healthy', url: 'https://livinghealthy24.com/', logo: '/clients/living-healthy.svg' },
  { name: 'Go Office', url: 'http://gooffice.co.uk/', logo: '/clients/go-office.svg' },
];
