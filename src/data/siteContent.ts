import weddingVideo2 from '../assets/wedding_video_2.mp4';
import bg1 from '../assets/bg1.webp';

export const couple = {
  names: 'Mira & Arjun',
  date: '18 December 2026',
  location: 'Lakeview Manor, Udaipur',
  tagline: 'A tender celebration beside the water, planned with grace from hello to last dance.',
};

export const imageIds = {
  hero: 'photo-1519741497674-611481863552',
  portrait: 'photo-1529636798458-92182e662485',
  ceremony: 'photo-1465495976277-4387d4b0e4a6',
  reception: 'photo-1519225421980-715cb0215aed',
  florals: 'photo-1523438885200-e635ba2c371e',
  dance: 'photo-1513278974582-3e1b4a4fa21e',
  detail: 'photo-1520854221256-17451cc331bf',
  table: 'photo-1464366400600-7168b8af9bc3',
};

export const moments = [
  {
    time: '4:30 PM',
    title: 'Garden vows',
    copy: 'Arrive early for music, jasmine tea, and the walk to the lakeside mandap.',
  },
  {
    time: '6:15 PM',
    title: 'Golden hour portraits',
    copy: 'Family portraits flow right after the ceremony while the terrace opens.',
  },
  {
    time: '7:30 PM',
    title: 'Dinner under glass',
    copy: 'A candlelit menu, handwritten notes, and a first toast from the balcony.',
  },
  {
    time: '9:00 PM',
    title: 'Sangeet afterglow',
    copy: 'Live percussion, late desserts, and a dance floor that stays open.',
  },
];

export const gallery = [
  { id: 'local-bg1', src: bg1, alt: 'Outdoor wedding ceremony framed by flowers' },
  { id: imageIds.portrait,  alt: 'Couple sharing a tender moment together' },
  { id: imageIds.reception, alt: 'Wedding reception with candles and hanging lights' },
  { id: imageIds.florals,   alt: 'Wedding bouquet with white flowers and greenery' },
  { id: imageIds.dance,     alt: 'Couple dancing during a wedding reception' },
  { id: imageIds.detail,    alt: 'Wedding ring detail on a vow book' },
];

export const offerings = [
  {
    name: 'Signature Invite',
    price: '$499',
    copy: 'One refined wedding story with RSVP, travel notes, gallery, and timeline.',
  },
  {
    name: 'Celebration Suite',
    price: '$899',
    copy: 'Multi-event pages, photo curation, custom motion, and guest grouping.',
  },
  {
    name: 'Concierge Launch',
    price: '$1,499',
    copy: 'White-glove setup, copy polishing, video hero, analytics, and launch care.',
  },
];

export const filmChapters = [
  {
    eyebrow: 'Chapter one',
    title: 'The walk in.',
    copy: 'A soft-moving welcome film gives guests the feeling of arriving before the day begins.',
    poster: imageIds.table,
    source: 'https://cdn.pixabay.com/video/2024/12/05/245102_large.mp4',
  },
  {
    eyebrow: 'Chapter two',
    title: 'The room blooms.',
    copy: 'Scroll a little further and the film shifts into details, florals, and atmosphere.',
    poster: imageIds.florals,
    source: weddingVideo2,
  },
];
