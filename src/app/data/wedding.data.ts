export interface NavItem {
  label: string;
  targetId: string;
}

export interface EventItem {
  name: string;
  time: string;
}

export interface EventDay {
  dateTitle: string;
  items: EventItem[];
}

export interface GalleryItem {
  id: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
}

export const WEDDING_DATA = {
  couple: {
    first: 'Honey',
    second: 'Raj',
  },
  navItems: [
    { label: 'Welcome', targetId: 'welcome' },
    { label: 'Our Story', targetId: 'story' },
    { label: 'Countdown', targetId: 'countdown' },
    { label: 'Events', targetId: 'events' },
    { label: 'Venue', targetId: 'venue' },
    { label: 'Gallery', targetId: 'gallery' },
  ] as NavItem[],
  hero: {
    eyebrow: 'A CELEBRATION OF LOVE',
    subtitle: 'Together with our families, we invite you to celebrate our wedding.',
    saveTheDateLabel: 'SAVE THE DATE',
    weddingDateDisplay: '22 February 2027',
    photoSrc: '/assets/images/hero-couple.jpg',
    photoAlt: 'Black and white portrait of Raj and Honey holding hands',
  },
  story: {
    eyebrow: 'A LITTLE ABOUT US',
    title: 'Our Story',
    photoSrc: '/assets/images/story-001.jpg',
    photoAlt: 'Raj and Honey wedding album spread 001',
    paragraphs: [
      'Our story began with a beautiful coincidence at a family celebration. What started as simple conversations slowly turned into a beautiful bond of love. Through four wonderful years of togetherness, we chose each other every day, dreamed of a future together, and with the love, blessings and happiness of our families, our love story is now ready to become a forever story.',
      'Two hearts, one love, two families, one beautiful beginning. ❤️',
    ],
  },
  countdown: {
    eyebrow: 'UNTIL THE WEDDING DAY',
    title: 'Wedding Countdown',
    targetYear: 2027,
    targetMonthIndex: 1, // February (0-indexed)
    targetDay: 22,
    caption: 'Counting down to 22 February 2027 in your local timezone.',
  },
  events: {
    eyebrow: 'CELEBRATE WITH US',
    title: 'Wedding Events',
    days: [
      {
        dateTitle: 'Sunday 21 February 2027',
        items: [
          { name: 'Ganesh Sthapana', time: '8:30 AM' },
          { name: 'Mandap Muhurat', time: '8:30 AM' },
          { name: 'Raas Garba', time: '8:00 PM' },
        ],
      },
      {
        dateTitle: 'Monday 22 February 2027',
        items: [
          { name: 'Grahshanti', time: '2:00 PM' },
          { name: 'Bhojan', time: '5:00 PM' },
          { name: 'Hast Melap', time: '6:00 PM' },
        ],
      },
    ] as EventDay[],
  },
  venue: {
    eyebrow: 'WHERE TO FIND US',
    title: 'Venue',
    shortAddress: 'Patel Fariyu, Dindoli, Surat',
    fullAddress: 'Patel Fariyu, Dindoli, Surat, Gujarat, India',
    ctaLabel: 'Search this address on Google Maps',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Patel+Fariyu%2C+Dindoli%2C+Surat%2C+Gujarat%2C+India',
  },
  gallery: {
    eyebrow: 'THE TWO OF US',
    title: 'Photo Gallery',
    items: [
      {
        id: '011',
        imageSrc: '/assets/images/gallery-011.jpg',
        imageAlt: 'Honey and Raj photo collage 011 — Together',
        caption: 'Together',
      },
      {
        id: '010',
        imageSrc: '/assets/images/gallery-010.jpg',
        imageAlt: 'Honey and Raj photo collage 010 — With love',
        caption: 'With love',
      },
    ] as GalleryItem[],
  },
  footer: {
    subtext: 'WITH LOVE',
    backToTopLabel: 'Back to top',
  },
} as const;
