import { InviteLang } from '../../data/raj-kankotri.data';

export interface RajGalleryPhoto {
  src: string;
  captionEn: string;
  captionGu: string;
  aspect: 'portrait' | 'landscape';
}

export interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

const GUJARATI_DIGITS = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];

export const RAJ_ENGAGEMENT_PHOTOS: readonly RajGalleryPhoto[] = [
  {
    src: '/assets/images/eng-234a1656.jpg',
    captionEn: 'Walk Under the Palms — Forever Promise',
    captionGu: 'પ્રેમભર્યું વચન — જીવનભરનો સાથ',
    aspect: 'landscape',
  },
  {
    src: '/assets/images/eng-234a1642.jpg',
    captionEn: 'Quietly in Love',
    captionGu: 'હૃદયથી હૃદયનો મેળાપ',
    aspect: 'portrait',
  },
  {
    src: '/assets/images/eng-234a1622.jpg',
    captionEn: 'Sunlit Smiles & Shared Dreams',
    captionGu: 'સોનેરી સ્મિત અને સહિયારા સપના',
    aspect: 'portrait',
  },
  {
    src: '/assets/images/eng-234a1666.jpg',
    captionEn: 'Stepping Hand in Hand',
    captionGu: 'હાથમાં હાથ મિલાવીને નવી શરૂઆત',
    aspect: 'landscape',
  },
  {
    src: '/assets/images/eng-234a1595.jpg',
    captionEn: 'Pure Joyful Moments',
    captionGu: 'નિર્દોષ આનંદની મીઠી ક્ષણો',
    aspect: 'portrait',
  },
  {
    src: '/assets/images/eng-234a1517.jpg',
    captionEn: 'Poised Together in Grace',
    captionGu: 'શાંતિ અને સ્નેહનું સુંદર બંધન',
    aspect: 'portrait',
  },
  {
    src: '/assets/images/eng-234a1554.jpg',
    captionEn: 'Beside You Always',
    captionGu: 'દરેક ડગલે સદા સાથે',
    aspect: 'portrait',
  },
  {
    src: '/assets/images/eng-234a1505.jpg',
    captionEn: 'Wrapped in Warmth',
    captionGu: 'પ્રેમ અને વિશ્વાસની છાયા',
    aspect: 'landscape',
  },
  {
    src: '/assets/images/eng-234a1697.jpg',
    captionEn: 'Walking Toward Forever',
    captionGu: 'અનંત સાથ તરફ પ્રયાણ',
    aspect: 'landscape',
  },
] as const;

export function toGujaratiDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => GUJARATI_DIGITS[Number(digit)] ?? digit);
}

export function formatDigitDisplay(value: string, lang: InviteLang): string {
  return lang === 'gu' ? toGujaratiDigits(value) : value;
}

/** Target: 22 Feb 2027, 2:00 PM IST (08:30 UTC) — Raj's Varyatra & Wedding Day */
export const RAJ_WEDDING_TIMESTAMP_UTC = Date.UTC(2027, 1, 22, 8, 30, 0);

export function computeRajCountdown(nowMs = Date.now()): CountdownParts {
  const diff = Math.max(0, RAJ_WEDDING_TIMESTAMP_UTC - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export function downloadRajCalendarIcs(): void {
  if (typeof document === 'undefined' || typeof Blob === 'undefined') {
    return;
  }

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Raj & Honey Wedding//Mistri Parivar//EN',
    'BEGIN:VEVENT',
    'UID:raj-honey-wedding-20270222@honey-raj.vercel.app',
    'DTSTAMP:20261207T120000Z',
    'DTSTART:20270222T083000Z',
    'DTEND:20270222T173000Z',
    'SUMMARY:Shubh Vivah — Raj & Honey (Mistri Parivar)',
    'DESCRIPTION:Mistri Parivar warmly invites you to the wedding celebration of Raj & Honey.',
    'LOCATION:4/101 Shagun Residency\\, Ashram Road\\, Jahangirpura\\, Surat - 395005\\, Gujarat',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'raj-honey-wedding-2027.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
