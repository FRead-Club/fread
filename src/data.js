const base = import.meta.env.BASE_URL;

// Site content that changes often lives here, so updates don't require touching layout code.

export const totals = {
  collected: 6300,
  distributed: 3200, // shown as "3,200+"
  raised: 7000,
};

export const contactEmail = 'staff@freadinc.org';

export const donationFormUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLSd5uNrNT9BaDytkXvLNsRG-Ds18wBhXfsqgKAXbOCxxk-ZLbA/viewform';

// Each entry is one bookshelf. Shelves in the same building share coordinates.
export const locations = [
  {
    id: 'food-pantry',
    name: 'Newton Food Pantry',
    detail: 'Newton’s oldest and largest food pantry',
    address: '131 Rumford Avenue, Newton, MA 02466',
    url: 'https://newtonfoodpantry.org/',
    coords: [42.35805, -71.24077],
    region: 'Newton',
  },
  {
    id: 'red-cross-pantry',
    name: 'Red Cross Boston Food Pantry',
    detail: 'American Red Cross of Massachusetts, entrance on Proctor Street',
    address: '1033 Massachusetts Avenue, Boston, MA 02118',
    url: 'https://www.redcross.org/local/massachusetts/about-us/our-work/food-and-nutrition-programs.html',
    coords: [42.32755, -71.06729],
    region: 'Boston',
  },
  {
    id: 'ymca',
    name: 'Wells Ave YMCA',
    detail: 'West Suburban YMCA',
    address: '135 Wells Avenue, Newton, MA 02459',
    url: 'https://wsymca.org/locations/wells-ave-ymca',
    coords: [42.29224, -71.19529],
    region: 'Newton',
  },
  {
    id: 'meei-2',
    name: 'Mass General Hospital',
    detail: 'Pediatric Otolaryngology, Mass Eye and Ear, 2nd floor',
    address: '243 Charles Street, Boston, MA 02114',
    url: 'https://www.massgeneralbrigham.org/en/locations/boston-ma/mass-eye-and-ear-pediatric-otolaryngology-clinic-loc0000280553',
    coords: [42.36282, -71.0701],
    region: 'Boston',
    building: 'meei',
  },
  {
    id: 'meei-10',
    name: 'Mass General Hospital',
    detail: 'Mass Eye and Ear Pediatric Inpatient Unit, 10th floor',
    address: '243 Charles Street, Boston, MA 02114',
    url: 'https://www.massgeneralbrigham.org/en/locations/boston-ma/mass-eye-and-ear-loc0000247014',
    coords: [42.36282, -71.0701],
    region: 'Boston',
    building: 'meei',
  },
  {
    id: 'yawkey-gi',
    name: 'Mass General Brigham for Children',
    detail: 'Gastroenterology and Nutrition Clinic, Yawkey Building, 6th floor, Suite 6B',
    address: '55 Fruit Street, Boston, MA 02114',
    url: 'https://www.massgeneralbrigham.org/en/locations/boston-ma/mass-general-brigham-for-children-gastroenterology-clinic-loc0000280194',
    coords: [42.36235, -71.06835],
    region: 'Boston',
  },
  {
    id: 'milford',
    name: 'Milford Youth Center',
    detail: 'Game room',
    address: '24 Pearl Street, Milford, MA 01757',
    url: 'https://milfordyouthcenter.org/',
    coords: [42.14329, -71.51766],
    region: 'Milford',
  },
];

export const chapters = [
  {
    id: 'newton-south',
    school: 'Newton South High School',
    town: 'Newton, MA',
    note: 'Our founding chapter. Newton South students started FRead, run book drives across the city and stock every shelf on our map.',
    coords: [42.31232, -71.18901],
    href: '#leaders',
    linkText: 'Meet the team',
  },
  {
    id: 'needham',
    school: 'Needham High School',
    town: 'Needham, MA',
    note: 'Our second chapter brings FRead book drives to Needham and helps us reach more waiting rooms west of Boston.',
    coords: [42.28684, -71.23159],
    href: `${base}needham/`,
    linkText: 'Visit the Needham chapter',
  },
];

// Student leaders shown as cards. year is optional; photo goes in /public/img/leaders/.
export const leaders = {
  'newton-south': [
    { name: 'Cooper McFarland', role: 'Co-founder and President', year: 'Class of 2027' },
    { name: 'Charlie Gomes Casseres', role: 'Vice President', year: 'Class of 2027' },
    { name: 'Lev Smolsky', role: 'Director of Distribution', year: 'Class of 2027' },
    { name: 'Jack Kapilow', role: 'Director of Collections', year: 'Class of 2028' },
  ],
  needham: [
    { name: 'Max Cooper', role: 'Chapter President', year: 'Class of 2027' },
    { name: 'Jonathan Carrita', role: 'Chapter Vice President', year: 'Class of 2027' },
  ],
};

// Officers and directors of FRead Inc. as filed for the nonprofit corporation.
// name: null shows a "to be added" placeholder.
export const officers = [
  { name: 'Cooper McFarland', role: 'Co-founder, President and Director' },
  { name: 'Michael McFarland', role: 'Treasurer and Director' },
  { name: 'Cheryl Hersh', role: 'Director' },
  { name: 'Brooke McFarland', role: 'Secretary' },
]

export const partners = [
  { name: 'Mass Eye and Ear', logo: `${base}img/mass-eye-ear.png`, url: 'https://www.massgeneralbrigham.org/en/locations/boston-ma/mass-eye-and-ear-loc0000247014', kind: 'Partner' },
  { name: 'The Dimock Center', logo: `${base}img/dimock.png`, url: 'https://dimock.org/', kind: 'Partner' },
  { name: 'Eureka Express', logo: `${base}img/eureka-express.png`, url: 'https://www.linkedin.com/company/eureka-express', kind: 'Partner' },
];

export const publishers = [
  { name: 'Star Bright Books', url: 'https://starbrightbooks.com/' },
  { name: 'Candlewick Press', url: 'https://www.candlewick.com/' },
];
