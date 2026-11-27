import type { ImageSourcePropType } from 'react-native';

// Hard-coded content from the Figma home screen (the task says this is fine).
export const PRACTICE_URL = 'https://examduo.ai/cat/practice';

export const user = {
  name: 'Harsh',
  exam: 'JEE Main',
  target: 'Target 2027',
  avatar: require('../../assets/images/avatar.png'),
};

export const banner = {
  tag: 'TEST SERIES',
  target: 'Target JEE Main 2027',
  title: 'UTS-I Ultimate Test Series',
  price: 'Starting at ₹999',
  starts: 'Starts Nov 1st 2026',
  image: require('../../assets/images/banner-kid.png'),
};
// The design shows three carousel dots but only one banner, so we repeat it.
export const bannerSlides = [banner, banner, banner];

export const examFilters = ['All', 'JEE Main', 'JEE Advanced', 'NEET', 'Target 2027', 'CUET', 'Target 2028'];

export type Course = {
  id: string;
  title: string;
  dates: string;
  price: string;
  mrp: string;
  discount: string;
  image: ImageSourcePropType;
  tags: string[]; // which filter chips this course shows up under
};

const champ = require('../../assets/images/course-champ.png');

export const courses: Course[] = [
  { id: 'champ-3', title: 'CHAMP-III 2026-27', dates: '28 Oct – 31 Dec 26', price: '₹2,999', mrp: '₹4,284', discount: '30% OFF', image: champ, tags: ['JEE Main', 'JEE Advanced', 'Target 2027'] },
  { id: 'prakhar-1', title: 'Prakhar Integrated-1 2027-28', dates: '28 Oct – 31 Dec 26', price: '₹2,999', mrp: '₹4,284', discount: '30% OFF', image: champ, tags: ['JEE Main', 'JEE Advanced', 'Target 2028'] },
  { id: 'champ-3b', title: 'CHAMP-III 2026-27', dates: '28 Oct – 31 Dec 26', price: '₹2,999', mrp: '₹4,284', discount: '30% OFF', image: champ, tags: ['JEE Main', 'Target 2027'] },
];

export const selections = {
  exams: ['JEE Main', 'JEE Advanced'],
  years: ['2026', '2025', '2024', '2023', '2022', '2021'],
  // Only JEE Main 2026 (2004) is in Figma; the rest are demo numbers.
  counts: {
    'JEE Main': { '2026': 2004, '2025': 1876, '2024': 1652, '2023': 1490, '2022': 1318, '2021': 1127 },
    'JEE Advanced': { '2026': 812, '2025': 745, '2024': 690, '2023': 604, '2022': 552, '2021': 487 },
  } as Record<string, Record<string, number>>,
  note: 'All ranks under AIR 25,000',
};

export type Topper = { name: string; exam: string; rank: string; photo?: ImageSourcePropType };

export const toppers: Topper[] = [
  { name: 'Udyan Goyal', exam: 'JEE Advanced 2026', rank: 'AIR 66', photo: require('../../assets/images/topper-udyan.png') },
  { name: 'Dhruvi Chhabra', exam: 'JEE Advanced 2026', rank: 'AIR 272', photo: require('../../assets/images/topper-dhruvi.png') },
  { name: 'Keshav Bansal', exam: 'JEE Advanced 2026', rank: 'AIR 382' },
];
