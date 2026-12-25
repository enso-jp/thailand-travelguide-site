export type RegionSlug = 'central' | 'north' | 'andaman' | 'gulf' | 'east';

export type RegionPlace = {
  name: string;
  href: string;
  photo: string;
};

export type Region = {
  slug: RegionSlug;
  name: string;
  summary: string;
  href: string;
  photo: string;
  places: RegionPlace[];
};

export type ProvinceShape = {
  name: string;
  region: RegionSlug;
  corridor: string;
  href: string;
  cx: number;
  cy: number;
  d: string;
};

export type MapPin = {
  name: string;
  province: string;
  href: string;
  region?: RegionSlug;
  x: number;
  y: number;
  lx: number;
  ly: number;
  anchor: 'start' | 'middle' | 'end';
};

export const REGIONS: Region[] = [
  {
    slug: 'central',
    name: 'Bangkok & Central Plains',
    href: '/destinations/central-and-east',
    photo: '/photos/bangkok.jpg',
    summary:
      'Land in Bangkok, then add Ayutthaya ruins, a Kanchanaburi waterfall day, or a Hua Hin weekend. Amphawa is the Friday canal, not a first-morning stop.',
    places: [
      { name: 'Bangkok', href: '/bangkok', photo: '/photos/bangkok.jpg' },
      { name: 'Ayutthaya', href: '/ayutthaya', photo: '/photos/ayutthaya.jpg' },
      { name: 'Kanchanaburi', href: '/kanchanaburi', photo: '/photos/kanchanaburi.jpg' },
      { name: 'Hua Hin', href: '/hua-hin', photo: '/photos/hua-hin.jpg' },
      { name: 'Amphawa', href: '/attractions/damnoen-saduak-and-amphawa-floating-markets', photo: '/photos/riverside.jpg' },
    ],
  },
  {
    slug: 'north',
    name: 'Northern Highlands',
    href: '/destinations/northern-thailand',
    photo: '/photos/chiang-mai.jpg',
    summary:
      'Chiang Mai first. Add Chiang Rai for the White Temple, Pai for the mountain road, or Sukhothai if you want a second ruin park.',
    places: [
      { name: 'Chiang Mai', href: '/chiang-mai', photo: '/photos/chiang-mai.jpg' },
      { name: 'Chiang Rai', href: '/chiang-rai', photo: '/photos/chiang-rai.jpg' },
      { name: 'Pai', href: '/pai', photo: '/photos/pai.jpg' },
      { name: 'Mae Hong Son', href: '/itineraries/7-days-northern-thailand-loop', photo: '/photos/northern.jpg' },
      { name: 'Sukhothai', href: '/sukhothai', photo: '/photos/sukhothai.jpg' },
    ],
  },
  {
    slug: 'andaman',
    name: 'Andaman Coast',
    href: '/destinations',
    photo: '/photos/phuket.jpg',
    summary:
      'Phuket, Krabi, Phi Phi, Lanta, Khao Lak, and Khao Sok share one sea. Use November to April. Do not add the Gulf on the same first week.',
    places: [
      { name: 'Phuket', href: '/phuket', photo: '/photos/phuket.jpg' },
      { name: 'Krabi', href: '/krabi', photo: '/photos/krabi.jpg' },
      { name: 'Koh Phi Phi', href: '/koh-phi-phi', photo: '/photos/phi-phi.jpg' },
      { name: 'Koh Lanta', href: '/koh-lanta', photo: '/photos/koh-lanta.jpg' },
      { name: 'Khao Sok', href: '/khao-sok', photo: '/photos/food-b5-khao-sok.jpg' },
    ],
  },
  {
    slug: 'gulf',
    name: 'Gulf of Thailand Islands',
    href: '/destinations',
    photo: '/photos/koh-samui.jpg',
    summary:
      'Samui, Phangan, Tao, and Ang Thong sit on the Lower Gulf. Easier January to September. Fly USM or boat from Surat Thani or Chumphon.',
    places: [
      { name: 'Koh Samui', href: '/koh-samui', photo: '/photos/koh-samui.jpg' },
      { name: 'Koh Phangan', href: '/koh-phangan', photo: '/photos/koh-phangan.jpg' },
      { name: 'Koh Tao', href: '/koh-tao', photo: '/photos/koh-tao.jpg' },
      { name: 'Ang Thong', href: '/koh-samui/ang-thong-marine-park', photo: '/photos/ang-thong.jpg' },
      { name: 'Koh Lipe', href: '/koh-lipe', photo: '/photos/koh-lipe.jpg' },
    ],
  },
  {
    slug: 'east',
    name: 'Eastern Seaboard & Isan',
    href: '/destinations/central-and-east',
    photo: '/photos/pattaya.jpg',
    summary:
      'Pattaya is the east gulf city. Koh Chang and Koh Kood need a Trat boat. Khao Yai is the park weekend. Ubon is the Isan plate, not a beach.',
    places: [
      { name: 'Pattaya', href: '/pattaya', photo: '/photos/pattaya.jpg' },
      { name: 'Koh Chang', href: '/koh-chang', photo: '/photos/koh-chang.jpg' },
      { name: 'Koh Kood', href: '/koh-kood', photo: '/photos/koh-kood.jpg' },
      { name: 'Khao Yai', href: '/khao-yai', photo: '/photos/khao-yai.jpg' },
      { name: 'Hua Hin', href: '/hua-hin', photo: '/photos/hua-hin.jpg' },
    ],
  },
];

export const MAP_PINS: MapPin[] = [
  {
    "name": "Bangkok",
    "province": "Bangkok",
    "href": "/bangkok",
    "region": "central",
    "x": 140.3,
    "y": 290.7,
    "lx": 149.3,
    "ly": 294.7,
    "anchor": "start"
  },
  {
    "name": "Ayutthaya",
    "province": "Ayutthaya",
    "href": "/ayutthaya",
    "region": "central",
    "x": 143.7,
    "y": 265.7,
    "lx": 152.7,
    "ly": 268.7,
    "anchor": "start"
  },
  {
    "name": "Kanchanaburi",
    "province": "Kanchanaburi",
    "href": "/kanchanaburi",
    "region": "central",
    "x": 101.9,
    "y": 279.8,
    "lx": 92.9,
    "ly": 283.8,
    "anchor": "end"
  },
  {
    "name": "Hua Hin",
    "province": "Prachuap Khiri Khan",
    "href": "/hua-hin",
    "region": "central",
    "x": 118.7,
    "y": 339.1,
    "lx": 109.7,
    "ly": 343.1,
    "anchor": "end"
  },
  {
    "name": "Lop Buri",
    "province": "Lop Buri",
    "href": "/destinations/central-and-east",
    "region": "central",
    "x": 146.3,
    "y": 248.2,
    "lx": 155.3,
    "ly": 250.2,
    "anchor": "start"
  },
  {
    "name": "Chiang Mai",
    "province": "Chiang Mai",
    "href": "/chiang-mai",
    "region": "north",
    "x": 80.1,
    "y": 85.5,
    "lx": 89.1,
    "ly": 89.5,
    "anchor": "start"
  },
  {
    "name": "Chiang Rai",
    "province": "Chiang Rai",
    "href": "/chiang-rai",
    "region": "north",
    "x": 113.8,
    "y": 39.8,
    "lx": 122.8,
    "ly": 43.8,
    "anchor": "start"
  },
  {
    "name": "Pai",
    "province": "Mae Hong Son",
    "href": "/pai",
    "region": "north",
    "x": 58.5,
    "y": 62.3,
    "lx": 49.5,
    "ly": 66.3,
    "anchor": "end"
  },
  {
    "name": "Nan",
    "province": "Nan",
    "href": "/destinations/northern-thailand",
    "region": "north",
    "x": 151.1,
    "y": 86.1,
    "lx": 160.1,
    "ly": 90.1,
    "anchor": "start"
  },
  {
    "name": "Sukhothai",
    "province": "Sukhothai",
    "href": "/sukhothai",
    "region": "north",
    "x": 113.4,
    "y": 158.2,
    "lx": 104.4,
    "ly": 162.2,
    "anchor": "end"
  },
  {
    "name": "Phitsanulok",
    "province": "Phitsanulok",
    "href": "/destinations/northern-thailand",
    "region": "north",
    "x": 131.0,
    "y": 165.7,
    "lx": 140.0,
    "ly": 170.7,
    "anchor": "start"
  },
  {
    "name": "Pattaya",
    "province": "Chon Buri",
    "href": "/pattaya",
    "region": "east",
    "x": 155.4,
    "y": 324.6,
    "lx": 146.4,
    "ly": 328.6,
    "anchor": "end"
  },
  {
    "name": "Khao Yai",
    "province": "Nakhon Ratchasima",
    "href": "/khao-yai",
    "region": "east",
    "x": 174.9,
    "y": 262.9,
    "lx": 183.9,
    "ly": 266.9,
    "anchor": "start"
  },
  {
    "name": "Koh Chang",
    "province": "Koh Chang",
    "href": "/koh-chang",
    "region": "east",
    "x": 213.0,
    "y": 360.3,
    "lx": 204.0,
    "ly": 362.3,
    "anchor": "end"
  },
  {
    "name": "Koh Kood",
    "province": "Koh Kood",
    "href": "/koh-kood",
    "region": "east",
    "x": 222.3,
    "y": 376.6,
    "lx": 231.3,
    "ly": 381.6,
    "anchor": "start"
  },
  {
    "name": "Khon Kaen",
    "province": "Khon Kaen",
    "href": "/thai-food/isan",
    "region": "east",
    "x": 233.0,
    "y": 181.2,
    "lx": 242.0,
    "ly": 185.2,
    "anchor": "start"
  },
  {
    "name": "Udon Thani",
    "province": "Udon Thani",
    "href": "/thai-food/isan",
    "region": "east",
    "x": 231.0,
    "y": 141.6,
    "lx": 240.0,
    "ly": 145.6,
    "anchor": "start"
  },
  {
    "name": "Ubon Ratchathani",
    "province": "Ubon Ratchathani",
    "href": "/thai-food/isan",
    "region": "east",
    "x": 313.2,
    "y": 230.7,
    "lx": 304.2,
    "ly": 234.7,
    "anchor": "end"
  },
  {
    "name": "Khao Sok",
    "province": "Phang Nga",
    "href": "/khao-sok",
    "region": "andaman",
    "x": 62.1,
    "y": 488.1,
    "lx": 53.1,
    "ly": 491.1,
    "anchor": "end"
  },
  {
    "name": "Phuket",
    "province": "Phuket",
    "href": "/phuket",
    "region": "andaman",
    "x": 54.5,
    "y": 530.2,
    "lx": 45.5,
    "ly": 528.2,
    "anchor": "end"
  },
  {
    "name": "Krabi",
    "province": "Krabi",
    "href": "/krabi",
    "region": "andaman",
    "x": 77.0,
    "y": 521.9,
    "lx": 86.0,
    "ly": 523.9,
    "anchor": "start"
  },
  {
    "name": "Koh Phi Phi",
    "province": "Koh Phi Phi",
    "href": "/koh-phi-phi",
    "region": "andaman",
    "x": 71.9,
    "y": 535.9,
    "lx": 62.9,
    "ly": 544.9,
    "anchor": "end"
  },
  {
    "name": "Koh Lanta",
    "province": "Koh Lanta",
    "href": "/koh-lanta",
    "region": "andaman",
    "x": 83.5,
    "y": 543.3,
    "lx": 92.5,
    "ly": 548.3,
    "anchor": "start"
  },
  {
    "name": "Koh Lipe",
    "province": "Satun",
    "href": "/koh-lipe",
    "region": "andaman",
    "x": 92.6,
    "y": 585.3,
    "lx": 83.6,
    "ly": 589.3,
    "anchor": "end"
  },
  {
    "name": "Chumphon",
    "province": "Chumphon",
    "href": "/koh-tao",
    "region": "gulf",
    "x": 87.9,
    "y": 423.7,
    "lx": 78.9,
    "ly": 427.7,
    "anchor": "end"
  },
  {
    "name": "Koh Tao",
    "province": "Koh Tao",
    "href": "/koh-tao",
    "region": "gulf",
    "x": 114.0,
    "y": 439.9,
    "lx": 123.0,
    "ly": 441.9,
    "anchor": "start"
  },
  {
    "name": "Koh Phangan",
    "province": "Koh Phangan",
    "href": "/koh-phangan",
    "region": "gulf",
    "x": 121.0,
    "y": 454.8,
    "lx": 130.0,
    "ly": 456.8,
    "anchor": "start"
  },
  {
    "name": "Koh Samui",
    "province": "Koh Samui",
    "href": "/koh-samui",
    "region": "gulf",
    "x": 121.0,
    "y": 463.7,
    "lx": 130.0,
    "ly": 470.7,
    "anchor": "start"
  },
  {
    "name": "Surat Thani",
    "province": "Surat Thani",
    "href": "/koh-samui",
    "region": "gulf",
    "x": 93.5,
    "y": 479.0,
    "lx": 84.5,
    "ly": 483.0,
    "anchor": "end"
  },
  {
    "name": "Songkhla",
    "province": "Songkhla",
    "href": "/destinations",
    "region": "gulf",
    "x": 144.0,
    "y": 558.4,
    "lx": 153.0,
    "ly": 562.4,
    "anchor": "start"
  },
  {
    "name": "Amnat Charoen",
    "province": "Amnat Charoen",
    "href": "/destinations/central-and-east",
    "x": 310.5,
    "y": 206.3,
    "lx": 302.0,
    "ly": 210.3,
    "anchor": "end"
  },
  {
    "name": "Ang Thong",
    "province": "Ang Thong",
    "href": "/destinations/central-and-east",
    "x": 134.8,
    "y": 254.8,
    "lx": 143.3,
    "ly": 258.8,
    "anchor": "start"
  },
  {
    "name": "Bueng Kan",
    "province": "Bueng Kan",
    "href": "/destinations/central-and-east",
    "x": 268.4,
    "y": 115.8,
    "lx": 259.9,
    "ly": 119.8,
    "anchor": "end"
  },
  {
    "name": "Buri Ram",
    "province": "Buri Ram",
    "href": "/destinations/central-and-east",
    "x": 236.6,
    "y": 238.5,
    "lx": 245.1,
    "ly": 242.5,
    "anchor": "start"
  },
  {
    "name": "Chachoengsao",
    "province": "Chachoengsao",
    "href": "/destinations/central-and-east",
    "x": 176.7,
    "y": 296.5,
    "lx": 185.2,
    "ly": 300.5,
    "anchor": "start"
  },
  {
    "name": "Chai Nat",
    "province": "Chai Nat",
    "href": "/destinations/central-and-east",
    "x": 122.1,
    "y": 233.7,
    "lx": 130.6,
    "ly": 237.7,
    "anchor": "start"
  },
  {
    "name": "Chaiyaphum",
    "province": "Chaiyaphum",
    "href": "/destinations/central-and-east",
    "x": 192.8,
    "y": 199.4,
    "lx": 201.3,
    "ly": 203.4,
    "anchor": "start"
  },
  {
    "name": "Chanthaburi",
    "province": "Chanthaburi",
    "href": "/destinations/central-and-east",
    "x": 203.8,
    "y": 331.1,
    "lx": 212.3,
    "ly": 335.1,
    "anchor": "start"
  },
  {
    "name": "Kalasin",
    "province": "Kalasin",
    "href": "/destinations/central-and-east",
    "x": 263.6,
    "y": 174.2,
    "lx": 255.1,
    "ly": 178.2,
    "anchor": "end"
  },
  {
    "name": "Kamphaeng Phet",
    "province": "Kamphaeng Phet",
    "href": "/destinations/northern-thailand",
    "x": 101.1,
    "y": 185.3,
    "lx": 109.6,
    "ly": 189.3,
    "anchor": "start"
  },
  {
    "name": "Lampang",
    "province": "Lampang",
    "href": "/destinations/northern-thailand",
    "x": 99.0,
    "y": 107.1,
    "lx": 107.5,
    "ly": 111.1,
    "anchor": "start"
  },
  {
    "name": "Lamphun",
    "province": "Lamphun",
    "href": "/destinations/northern-thailand",
    "x": 79.7,
    "y": 116.1,
    "lx": 88.2,
    "ly": 120.1,
    "anchor": "start"
  },
  {
    "name": "Loei",
    "province": "Loei",
    "href": "/destinations/central-and-east",
    "x": 185.1,
    "y": 141.4,
    "lx": 193.6,
    "ly": 145.4,
    "anchor": "start"
  },
  {
    "name": "Maha Sarakham",
    "province": "Maha Sarakham",
    "href": "/destinations/central-and-east",
    "x": 247.7,
    "y": 199.8,
    "lx": 256.2,
    "ly": 203.8,
    "anchor": "start"
  },
  {
    "name": "Mukdahan",
    "province": "Mukdahan",
    "href": "/destinations/central-and-east",
    "x": 299.9,
    "y": 176.0,
    "lx": 291.4,
    "ly": 180.0,
    "anchor": "end"
  },
  {
    "name": "Nakhon Nayok",
    "province": "Nakhon Nayok",
    "href": "/destinations/central-and-east",
    "x": 167.8,
    "y": 270.7,
    "lx": 176.3,
    "ly": 274.7,
    "anchor": "start"
  },
  {
    "name": "Nakhon Pathom",
    "province": "Nakhon Pathom",
    "href": "/destinations/central-and-east",
    "x": 125.3,
    "y": 284.8,
    "lx": 133.8,
    "ly": 288.8,
    "anchor": "start"
  },
  {
    "name": "Nakhon Phanom",
    "province": "Nakhon Phanom",
    "href": "/destinations/central-and-east",
    "x": 292.0,
    "y": 141.8,
    "lx": 283.5,
    "ly": 145.8,
    "anchor": "end"
  },
  {
    "name": "Nakhon Sawan",
    "province": "Nakhon Sawan",
    "href": "/destinations/northern-thailand",
    "x": 119.3,
    "y": 210.4,
    "lx": 127.8,
    "ly": 214.4,
    "anchor": "start"
  },
  {
    "name": "Nakhon Si Thammarat",
    "province": "Nakhon Si Thammarat",
    "href": "/koh-samui",
    "x": 110.1,
    "y": 506.4,
    "lx": 118.6,
    "ly": 510.4,
    "anchor": "start"
  },
  {
    "name": "Narathiwat",
    "province": "Narathiwat",
    "href": "/koh-samui",
    "x": 186.8,
    "y": 598.5,
    "lx": 195.3,
    "ly": 602.5,
    "anchor": "start"
  },
  {
    "name": "Nong Bua Lam Phu",
    "province": "Nong Bua Lam Phu",
    "href": "/destinations/central-and-east",
    "x": 211.5,
    "y": 152.2,
    "lx": 220.0,
    "ly": 156.2,
    "anchor": "start"
  },
  {
    "name": "Nong Khai",
    "province": "Nong Khai",
    "href": "/destinations/central-and-east",
    "x": 233.9,
    "y": 119.4,
    "lx": 242.4,
    "ly": 123.4,
    "anchor": "start"
  },
  {
    "name": "Nonthaburi",
    "province": "Nonthaburi",
    "href": "/destinations/central-and-east",
    "x": 134.8,
    "y": 281.3,
    "lx": 143.3,
    "ly": 285.3,
    "anchor": "start"
  },
  {
    "name": "Pathum Thani",
    "province": "Pathum Thani",
    "href": "/destinations/central-and-east",
    "x": 147.3,
    "y": 278.0,
    "lx": 155.8,
    "ly": 282.0,
    "anchor": "start"
  },
  {
    "name": "Pattani",
    "province": "Pattani",
    "href": "/koh-samui",
    "x": 174.8,
    "y": 578.0,
    "lx": 183.3,
    "ly": 582.0,
    "anchor": "start"
  },
  {
    "name": "Phatthalung",
    "province": "Phatthalung",
    "href": "/koh-samui",
    "x": 122.8,
    "y": 544.1,
    "lx": 131.3,
    "ly": 548.1,
    "anchor": "start"
  },
  {
    "name": "Phayao",
    "province": "Phayao",
    "href": "/destinations/northern-thailand",
    "x": 129.4,
    "y": 67.1,
    "lx": 137.9,
    "ly": 71.1,
    "anchor": "start"
  },
  {
    "name": "Phetchabun",
    "province": "Phetchabun",
    "href": "/destinations/northern-thailand",
    "x": 167.7,
    "y": 186.8,
    "lx": 176.2,
    "ly": 190.8,
    "anchor": "start"
  },
  {
    "name": "Phetchaburi",
    "province": "Phetchaburi",
    "href": "/destinations/central-and-east",
    "x": 104.6,
    "y": 320.9,
    "lx": 113.1,
    "ly": 324.9,
    "anchor": "start"
  },
  {
    "name": "Phichit",
    "province": "Phichit",
    "href": "/destinations/northern-thailand",
    "x": 135.0,
    "y": 190.7,
    "lx": 143.5,
    "ly": 194.7,
    "anchor": "start"
  },
  {
    "name": "Phrae",
    "province": "Phrae",
    "href": "/destinations/northern-thailand",
    "x": 121.7,
    "y": 109.7,
    "lx": 130.2,
    "ly": 113.7,
    "anchor": "start"
  },
  {
    "name": "Prachin Buri",
    "province": "Prachin Buri",
    "href": "/destinations/central-and-east",
    "x": 185.6,
    "y": 276.8,
    "lx": 194.1,
    "ly": 280.8,
    "anchor": "start"
  },
  {
    "name": "Ranong",
    "province": "Ranong",
    "href": "/phuket",
    "x": 66.5,
    "y": 448.3,
    "lx": 75.0,
    "ly": 452.3,
    "anchor": "start"
  },
  {
    "name": "Ratchaburi",
    "province": "Ratchaburi",
    "href": "/destinations/central-and-east",
    "x": 108.3,
    "y": 298.3,
    "lx": 116.8,
    "ly": 302.3,
    "anchor": "start"
  },
  {
    "name": "Rayong",
    "province": "Rayong",
    "href": "/destinations/central-and-east",
    "x": 178.2,
    "y": 325.5,
    "lx": 186.7,
    "ly": 329.5,
    "anchor": "start"
  },
  {
    "name": "Roi Et",
    "province": "Roi Et",
    "href": "/destinations/central-and-east",
    "x": 274.4,
    "y": 201.8,
    "lx": 265.9,
    "ly": 205.8,
    "anchor": "end"
  },
  {
    "name": "Sa Kaeo",
    "province": "Sa Kaeo",
    "href": "/destinations/central-and-east",
    "x": 210.3,
    "y": 288.8,
    "lx": 218.8,
    "ly": 292.8,
    "anchor": "start"
  },
  {
    "name": "Sakon Nakhon",
    "province": "Sakon Nakhon",
    "href": "/destinations/central-and-east",
    "x": 269.5,
    "y": 138.4,
    "lx": 261.0,
    "ly": 142.4,
    "anchor": "end"
  },
  {
    "name": "Samut Prakan",
    "province": "Samut Prakan",
    "href": "/destinations/central-and-east",
    "x": 146.6,
    "y": 296.7,
    "lx": 155.1,
    "ly": 300.7,
    "anchor": "start"
  },
  {
    "name": "Samut Sakhon",
    "province": "Samut Sakhon",
    "href": "/destinations/central-and-east",
    "x": 129.1,
    "y": 298.1,
    "lx": 137.6,
    "ly": 302.1,
    "anchor": "start"
  },
  {
    "name": "Samut Songkhram",
    "province": "Samut Songkhram",
    "href": "/attractions/damnoen-saduak-and-amphawa-floating-markets",
    "x": 119.3,
    "y": 306.1,
    "lx": 127.8,
    "ly": 310.1,
    "anchor": "start"
  },
  {
    "name": "Saraburi",
    "province": "Saraburi",
    "href": "/destinations/central-and-east",
    "x": 157.4,
    "y": 259.2,
    "lx": 165.9,
    "ly": 263.2,
    "anchor": "start"
  },
  {
    "name": "Si Sa Ket",
    "province": "Si Sa Ket",
    "href": "/destinations/central-and-east",
    "x": 296.2,
    "y": 244.7,
    "lx": 287.7,
    "ly": 248.7,
    "anchor": "end"
  },
  {
    "name": "Sing Buri",
    "province": "Sing Buri",
    "href": "/destinations/central-and-east",
    "x": 133.7,
    "y": 241.8,
    "lx": 142.2,
    "ly": 245.8,
    "anchor": "start"
  },
  {
    "name": "Suphan Buri",
    "province": "Suphan Buri",
    "href": "/destinations/central-and-east",
    "x": 113.3,
    "y": 253.3,
    "lx": 121.8,
    "ly": 257.3,
    "anchor": "start"
  },
  {
    "name": "Surin",
    "province": "Surin",
    "href": "/destinations/central-and-east",
    "x": 263.8,
    "y": 240.1,
    "lx": 255.3,
    "ly": 244.1,
    "anchor": "end"
  },
  {
    "name": "Tak",
    "province": "Tak",
    "href": "/destinations/northern-thailand",
    "x": 70.4,
    "y": 166.7,
    "lx": 78.9,
    "ly": 170.7,
    "anchor": "start"
  },
  {
    "name": "Trang",
    "province": "Trang",
    "href": "/phuket",
    "x": 104.0,
    "y": 547.9,
    "lx": 112.5,
    "ly": 551.9,
    "anchor": "start"
  },
  {
    "name": "Trat",
    "province": "Trat",
    "href": "/koh-chang",
    "x": 221.3,
    "y": 349.9,
    "lx": 229.8,
    "ly": 353.9,
    "anchor": "start"
  },
  {
    "name": "Uthai Thani",
    "province": "Uthai Thani",
    "href": "/destinations/northern-thailand",
    "x": 101.1,
    "y": 227.8,
    "lx": 109.6,
    "ly": 231.8,
    "anchor": "start"
  },
  {
    "name": "Uttaradit",
    "province": "Uttaradit",
    "href": "/destinations/northern-thailand",
    "x": 138.3,
    "y": 128.5,
    "lx": 146.8,
    "ly": 132.5,
    "anchor": "start"
  },
  {
    "name": "Yala",
    "province": "Yala",
    "href": "/koh-samui",
    "x": 167.7,
    "y": 596.0,
    "lx": 176.2,
    "ly": 600.0,
    "anchor": "start"
  },
  {
    "name": "Yasothon",
    "province": "Yasothon",
    "href": "/destinations/central-and-east",
    "x": 292.9,
    "y": 206.9,
    "lx": 284.4,
    "ly": 210.9,
    "anchor": "end"
  }
];

export const THAILAND_PROVINCES: ProvinceShape[] = [
  {
    "name": "Amnat Charoen",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 310.5,
    "cy": 206.3,
    "d": "M323.1 195.3L320.3 199.2L321.1 203.1L319.6 204.7L319.7 207.2L316.5 215.0L315.8 220.2L314.7 220.8L313.6 219.3L311.5 219.3L310.5 217.0L308.4 216.8L305.9 214.0L304.7 214.4L305.5 215.3L304.5 217.0L302.9 217.2L299.5 216.2L297.9 215.6L296.0 210.6L296.6 206.7L297.5 203.1L301.5 196.0L303.6 194.3L311.4 192.3L311.4 191.4L312.3 191.4L318.4 187.2L319.2 187.7L320.2 192.5L322.0 194.9Z"
  },
  {
    "name": "Ang Thong",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/destinations/central-and-east",
    "cx": 134.8,
    "cy": 254.8,
    "d": "M137.6 251.0L139.3 251.2L139.8 251.9L140.1 252.2L140.9 252.8L140.8 253.3L140.2 262.2L137.4 262.6L136.9 260.0L131.0 260.8L130.5 260.9L130.0 260.9L128.2 257.8L129.3 254.5L129.1 249.0L129.6 248.6L131.1 248.3L134.0 248.4Z"
  },
  {
    "name": "Bangkok",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/bangkok",
    "cx": 143.4,
    "cy": 292.1,
    "d": "M154.4 293.3L153.6 293.4L151.4 292.5L148.7 292.5L147.4 294.8L144.5 294.8L143.6 294.3L144.1 293.1L142.7 292.8L141.2 294.4L140.2 294.4L140.0 297.1L138.8 297.7L138.9 301.3L137.5 301.6L136.3 301.5L136.8 300.7L135.9 296.6L134.1 294.7L133.6 291.8L133.4 290.9L133.6 290.0L133.7 289.0L137.5 288.9L139.8 289.0L141.1 286.9L142.3 282.9L143.6 283.1L147.3 284.1L155.6 283.0L156.3 282.8L156.0 287.0L157.1 288.4L154.1 292.8Z"
  },
  {
    "name": "Bueng Kan",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 268.4,
    "cy": 115.8,
    "d": "M287.0 116.6L287.3 116.9L284.1 117.7L284.5 121.4L283.5 123.2L282.0 122.6L280.8 120.3L279.4 120.8L278.7 123.1L279.7 124.8L279.6 125.8L279.0 126.1L278.1 127.1L276.7 126.4L275.3 122.8L270.7 123.9L269.7 122.9L269.7 119.9L268.8 121.3L265.9 119.8L264.1 118.7L264.7 117.2L260.8 115.1L258.6 115.7L258.5 117.0L256.9 118.0L256.8 118.1L255.4 117.0L252.3 114.5L252.0 112.9L254.3 110.0L253.8 108.7L251.4 108.1L251.3 105.6L249.0 104.0L249.2 102.2L250.7 100.7L254.8 99.7L271.3 103.9L273.5 106.0L278.2 104.2L279.9 105.5L284.0 113.8Z"
  },
  {
    "name": "Buri Ram",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 236.6,
    "cy": 238.5,
    "d": "M244.1 220.3L243.8 221.6L246.1 225.1L247.1 224.9L249.7 227.3L254.1 225.6L259.3 227.4L257.1 232.4L258.0 238.5L256.9 240.1L257.1 242.7L250.9 249.4L248.7 256.4L249.7 262.3L249.1 266.8L247.4 267.4L242.9 268.7L236.1 273.9L236.1 274.0L228.1 275.4L223.7 274.9L223.4 274.7L223.0 272.8L224.3 269.1L222.3 262.5L220.2 260.8L219.1 258.0L220.0 253.9L217.4 245.9L219.7 247.8L222.5 247.4L222.0 242.6L220.6 241.3L224.4 242.5L227.9 241.9L229.7 240.6L230.7 237.0L232.7 234.6L238.9 231.9L238.5 226.5L239.5 225.3L237.6 224.2L240.0 221.3L236.4 219.1L232.9 219.3L231.5 217.8L231.2 215.2L231.1 213.9L231.3 214.1L234.3 214.0L236.1 208.2L237.4 207.8L238.2 208.8L240.0 211.2L238.6 212.8L243.0 217.6L242.9 219.5Z"
  },
  {
    "name": "Chachoengsao",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 176.7,
    "cy": 296.5,
    "d": "M165.7 282.0L166.3 283.4L166.3 286.9L168.5 285.9L173.9 286.4L182.5 291.0L183.5 289.6L187.6 290.7L188.1 289.2L189.9 288.8L192.2 291.8L194.3 292.1L194.9 292.0L195.3 294.1L196.7 297.7L199.4 297.9L199.4 301.2L197.6 302.1L199.1 305.6L199.6 307.8L198.0 309.4L196.1 310.4L195.3 312.5L194.1 311.8L189.7 314.2L188.6 314.5L188.5 313.8L180.8 305.2L174.6 302.9L170.5 298.8L165.6 297.5L162.2 299.2L162.3 300.6L159.3 302.7L159.9 301.6L154.7 302.3L153.8 302.0L158.0 295.9L157.0 294.3L154.4 293.3L154.1 292.8L157.1 288.4L156.0 287.0L156.3 282.8L156.3 282.6L156.8 282.4L162.7 281.8Z"
  },
  {
    "name": "Chai Nat",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/destinations/central-and-east",
    "cx": 122.1,
    "cy": 233.7,
    "d": "M132.7 233.2L132.3 233.3L131.2 235.4L132.5 236.8L131.0 238.9L132.6 240.0L130.5 242.0L128.8 241.8L126.6 243.0L122.2 241.5L122.0 242.8L119.1 243.7L112.4 242.0L109.5 241.6L109.7 241.1L109.5 240.0L112.8 236.4L110.4 232.8L109.2 228.4L111.1 227.1L116.0 228.4L121.0 228.1L122.7 229.3L123.3 226.2L121.6 224.1L122.7 223.6L122.7 222.9L123.8 222.9L125.1 222.8L128.8 225.5L130.8 228.2Z"
  },
  {
    "name": "Chaiyaphum",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 192.8,
    "cy": 199.4,
    "d": "M189.6 172.0L189.9 171.9L190.5 172.4L198.1 173.4L199.4 175.9L202.9 178.7L207.9 178.6L214.5 181.4L215.9 180.5L217.8 182.6L215.8 189.5L210.4 196.2L215.4 199.9L213.1 204.8L213.2 206.7L213.0 207.1L212.6 207.1L209.3 209.3L208.3 208.8L206.2 209.9L205.6 212.2L203.2 214.7L201.4 213.1L198.0 217.5L198.4 220.7L195.8 222.4L195.2 224.4L191.9 224.5L182.5 229.6L176.6 231.3L174.2 228.7L172.0 227.7L173.3 226.3L174.9 223.1L174.6 217.3L175.8 211.8L173.2 209.5L173.1 205.7L175.4 200.9L173.6 200.0L173.0 196.5L175.1 184.6L178.7 179.6L178.6 178.1L180.5 176.7L179.8 174.7L180.6 171.5L182.2 171.8L184.0 170.5Z"
  },
  {
    "name": "Chanthaburi",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 203.8,
    "cy": 331.1,
    "d": "M212.9 310.4L215.0 316.0L219.3 321.7L218.2 324.5L219.9 330.2L219.5 331.9L217.3 332.6L215.5 334.9L216.2 339.2L214.2 338.1L212.9 339.6L213.0 344.0L214.7 345.9L213.9 347.7L213.8 347.3L211.4 349.3L211.9 344.9L210.5 346.3L210.5 344.3L208.0 344.5L208.1 346.0L209.2 345.4L210.7 349.0L210.3 349.8L208.9 349.1L204.7 345.6L202.7 342.4L204.3 340.4L201.7 340.2L202.4 339.0L200.2 339.3L202.4 341.0L202.1 343.2L200.2 340.5L198.2 340.4L197.8 337.6L197.7 340.7L192.2 334.2L191.4 333.8L192.6 331.2L192.9 326.0L191.1 323.6L189.6 323.3L189.9 321.2L188.5 320.3L187.4 316.9L187.6 316.1L187.8 315.4L188.6 314.5L189.7 314.2L194.1 311.8L195.3 312.5L196.1 310.4L198.0 309.4L199.6 307.8L200.1 309.5L201.7 315.1L205.1 313.7L206.7 311.5L210.2 313.5Z"
  },
  {
    "name": "Chiang Mai",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/chiang-mai",
    "cx": 73.5,
    "cy": 85.0,
    "d": "M96.2 75.2L96.6 77.0L95.7 77.6L95.4 81.1L93.6 82.5L95.2 86.8L93.5 92.0L94.8 93.0L93.5 95.9L93.2 96.1L93.0 95.9L89.3 93.5L89.8 91.8L88.1 89.1L86.4 89.0L82.6 91.0L81.1 90.5L77.8 96.1L68.8 100.4L69.1 103.9L68.1 105.4L72.6 108.1L73.1 118.5L75.1 119.2L77.2 124.9L75.8 128.8L74.3 129.3L70.8 127.6L69.2 127.6L68.8 127.9L67.0 128.6L65.2 131.5L65.3 135.1L63.3 135.6L62.3 137.5L63.6 146.5L58.0 148.3L54.3 145.9L53.8 137.1L53.1 135.2L51.3 134.8L51.4 132.0L52.7 130.8L53.0 130.1L50.8 129.2L49.4 126.7L50.6 124.2L44.9 118.8L44.3 116.9L46.1 114.0L44.7 108.2L45.8 105.1L45.0 103.5L47.9 99.7L49.3 99.3L45.5 95.4L45.8 86.1L44.3 83.8L45.9 79.4L45.7 73.5L48.4 70.2L50.8 71.1L54.8 75.7L59.3 76.6L60.2 75.4L63.0 75.9L66.6 74.2L66.9 71.9L64.4 68.6L65.2 57.4L60.0 48.1L60.4 48.1L62.2 49.4L65.8 46.8L70.8 45.8L73.1 44.0L76.1 46.5L79.7 44.8L81.1 42.4L81.4 34.5L83.6 32.0L87.8 31.2L92.5 33.6L98.2 32.0L100.5 30.2L100.9 29.9L103.2 31.2L100.7 33.2L104.1 35.6L103.7 37.9L102.7 39.6L100.6 37.2L97.4 37.9L96.0 40.6L97.3 43.7L95.9 44.4L94.5 48.0L91.1 50.6L93.5 54.6L92.4 56.7L94.3 66.4L93.0 69.3Z"
  },
  {
    "name": "Chiang Rai",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/chiang-rai",
    "cx": 111.7,
    "cy": 44.8,
    "d": "M135.6 47.1L135.9 47.4L133.8 49.6L127.8 51.8L125.9 57.5L123.6 59.4L121.1 59.2L117.8 61.2L116.9 60.7L116.8 57.2L108.8 59.3L108.0 59.4L107.9 58.6L105.8 56.2L104.1 57.7L103.8 64.7L102.3 70.2L103.1 71.6L101.8 74.0L97.7 76.8L96.6 77.0L96.2 75.2L93.0 69.3L94.3 66.4L92.4 56.7L93.5 54.6L91.1 50.6L94.5 48.0L95.9 44.4L97.3 43.7L96.0 40.6L97.4 37.9L100.6 37.2L102.7 39.6L103.7 37.9L104.1 35.6L100.7 33.2L103.2 31.2L100.9 29.9L101.0 29.9L101.6 28.1L97.4 20.8L107.4 23.5L112.0 22.5L114.0 19.1L118.1 18.0L119.9 20.4L124.4 23.2L124.5 25.4L126.5 26.4L127.0 24.2L128.7 23.4L130.0 20.9L134.1 20.2L138.7 28.4L142.2 29.7L139.6 41.0L137.5 42.7Z"
  },
  {
    "name": "Chon Buri",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/pattaya",
    "cx": 165.3,
    "cy": 319.8,
    "d": "M152.3 333.1L151.9 334.8L151.2 334.4L150.9 333.4ZM188.5 313.8L188.6 314.5L187.8 315.4L187.6 316.1L186.3 315.5L183.5 316.2L182.8 318.0L179.9 318.7L178.3 320.3L175.6 320.8L172.7 318.6L171.0 319.6L167.2 318.4L166.8 320.7L163.5 320.6L162.8 321.5L163.9 325.2L160.2 329.9L159.2 336.2L159.1 337.9L157.2 337.1L157.5 335.7L154.5 335.7L154.7 333.7L153.7 333.4L154.9 330.9L155.8 331.2L156.8 329.9L154.7 324.8L157.5 320.4L155.3 317.5L157.9 313.3L156.6 309.5L157.4 307.7L159.4 306.9L159.2 302.8L159.3 302.7L162.3 300.6L162.2 299.2L165.6 297.5L170.5 298.8L174.6 302.9L180.8 305.2Z"
  },
  {
    "name": "Chumphon",
    "region": "gulf",
    "corridor": "Gulf of Thailand Islands",
    "href": "/koh-samui",
    "cx": 84.1,
    "cy": 427.9,
    "d": "M100.7 403.2L100.5 403.7L101.0 408.5L98.3 408.4L95.6 416.1L93.7 416.8L91.8 421.6L90.4 422.0L91.4 423.1L90.3 425.2L92.2 427.0L92.0 429.0L90.0 429.8L88.7 428.4L86.7 429.3L87.4 432.1L89.6 434.4L90.8 434.3L88.7 435.2L86.7 439.6L87.8 442.8L87.0 444.2L87.6 449.9L86.5 452.3L82.0 454.8L77.0 454.8L72.4 456.6L71.6 458.9L70.8 460.1L69.9 459.1L67.3 457.8L66.5 452.4L71.6 446.3L73.7 446.0L76.9 443.1L78.3 439.4L76.5 435.4L78.8 429.3L77.0 427.0L76.9 425.0L79.4 422.0L79.8 419.3L77.0 415.6L77.7 413.4L75.9 411.7L76.1 411.3L79.7 410.2L80.4 405.2L82.9 405.3L84.4 402.5L86.0 401.7L86.3 401.5L86.8 402.9L91.3 404.8L96.8 404.9Z"
  },
  {
    "name": "Kalasin",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 263.6,
    "cy": 174.2,
    "d": "M265.3 156.7L265.2 156.9L270.4 160.0L271.0 162.9L276.7 167.4L280.0 164.4L281.5 164.8L282.1 165.3L282.6 166.1L286.5 172.0L288.9 180.7L288.9 181.6L288.2 181.5L285.7 181.1L281.5 183.1L280.8 181.2L272.2 180.2L267.5 183.7L269.3 186.7L268.3 190.2L265.7 190.1L266.3 191.0L265.2 191.3L263.6 190.1L262.8 191.0L260.7 190.6L260.4 190.7L260.3 190.7L257.5 191.4L256.0 187.8L251.3 182.8L250.5 183.8L246.7 184.0L247.4 173.4L246.4 173.1L245.9 173.0L246.0 172.3L247.2 165.7L246.1 164.0L244.5 165.4L244.7 162.8L244.0 162.0L244.9 160.5L248.9 160.0L253.4 161.5L256.3 163.3L256.8 165.5L260.6 155.4L262.6 154.4L265.2 156.4Z"
  },
  {
    "name": "Kamphaeng Phet",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/destinations/northern-thailand",
    "cx": 101.1,
    "cy": 185.3,
    "d": "M115.9 170.6L116.6 171.2L116.2 172.9L117.1 175.3L120.1 176.3L121.4 178.1L121.7 179.0L120.2 183.1L120.0 185.1L120.2 185.4L118.6 187.3L116.0 196.3L113.3 198.6L109.5 206.5L107.3 208.0L105.2 204.2L102.2 202.6L99.0 203.5L94.4 202.7L91.6 203.8L88.8 201.9L84.4 203.9L83.8 204.6L83.7 203.2L83.5 199.4L81.8 198.0L81.1 194.2L81.3 183.0L80.2 180.4L81.0 179.6L84.8 180.0L90.4 177.0L90.6 172.6L92.5 169.7L94.0 164.0L94.5 163.0L95.6 163.8L101.3 163.3L102.8 166.0L108.2 169.4L114.5 169.2Z"
  },
  {
    "name": "Kanchanaburi",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/kanchanaburi",
    "cx": 85.0,
    "cy": 254.1,
    "d": "M78.3 229.7L79.9 231.0L80.2 232.1L80.6 236.7L83.6 239.5L86.3 239.1L90.6 240.3L91.8 240.0L91.8 240.1L93.0 243.6L92.2 246.6L95.9 249.5L97.9 249.4L98.9 252.6L101.7 251.1L102.3 248.3L106.8 248.0L112.0 253.2L115.1 254.7L114.3 256.1L116.1 257.9L113.5 259.5L113.4 270.6L111.1 274.0L111.4 276.7L112.6 277.4L112.9 278.2L112.8 278.8L115.5 282.5L115.7 283.0L115.2 283.3L112.4 288.3L107.9 288.0L102.2 290.7L99.4 289.0L94.8 290.9L90.6 290.3L86.5 292.0L86.3 291.7L84.7 289.8L84.1 285.7L81.0 282.8L78.2 277.3L70.9 272.6L69.1 269.8L64.9 268.0L58.2 256.8L52.8 251.4L49.8 245.5L48.9 237.9L47.4 235.7L48.6 232.7L48.1 231.0L50.3 230.7L52.7 228.1L56.6 229.5L56.0 227.9L57.0 225.3L59.9 224.4L62.2 226.7L63.3 225.5L62.7 213.1L62.6 212.5L67.4 214.8L69.8 219.9L76.5 228.8Z"
  },
  {
    "name": "Khon Kaen",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 221.8,
    "cy": 181.0,
    "d": "M237.7 164.9L244.0 162.0L244.7 162.8L244.5 165.4L246.1 164.0L247.2 165.7L246.0 172.3L245.9 173.0L246.0 173.6L243.1 178.3L237.1 181.1L237.2 183.7L233.7 187.9L233.9 196.2L236.0 199.4L237.0 206.7L237.4 207.8L236.1 208.2L234.3 214.0L231.3 214.1L231.1 213.9L230.0 213.0L228.5 212.7L227.4 210.7L216.8 211.7L213.5 208.0L213.0 207.1L213.2 206.7L213.1 204.8L215.4 199.9L210.4 196.2L215.8 189.5L217.8 182.6L215.9 180.5L214.5 181.4L207.9 178.6L202.9 178.7L199.4 175.9L198.1 173.4L190.5 172.4L189.9 171.9L190.1 171.4L191.3 169.0L191.5 168.0L194.7 166.8L202.0 163.6L202.6 163.1L204.1 163.2L207.5 164.3L210.7 163.0L213.2 165.8L216.7 167.1L219.9 166.8L222.0 168.2L224.1 167.8L224.7 165.3L226.6 160.7L226.9 160.2L228.3 155.4L232.8 159.4L232.8 163.4Z"
  },
  {
    "name": "Koh Chang",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/koh-chang",
    "cx": 213.1,
    "cy": 361.1,
    "d": "M210.4 356.1L213.4 357.3L217.4 363.0L216.8 363.9L214.8 362.2L214.7 363.5L212.1 363.1L212.4 363.9L211.3 363.3L211.5 360.0L209.7 356.1Z"
  },
  {
    "name": "Koh Kood",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/koh-kood",
    "cx": 221.3,
    "cy": 374.2,
    "d": "M220.6 369.2L219.4 371.4L217.3 370.2L218.6 368.7ZM222.5 372.9L222.2 373.6L223.5 373.4L224.5 374.9L223.9 381.5L222.6 380.1L220.3 379.3L221.1 378.0L220.3 375.1L221.6 370.7Z"
  },
  {
    "name": "Koh Lanta",
    "region": "andaman",
    "corridor": "Andaman Coast",
    "href": "/koh-lanta",
    "cx": 83.7,
    "cy": 542.3,
    "d": "M85.9 547.3L85.0 547.9L82.9 546.0L81.4 542.5L81.1 539.1L83.8 540.6L84.3 544.4ZM85.7 542.3L83.3 541.0L82.1 538.9L83.2 538.3L86.1 539.1Z"
  },
  {
    "name": "Koh Phangan",
    "region": "gulf",
    "corridor": "Gulf of Thailand Islands",
    "href": "/koh-phangan",
    "cx": 121.5,
    "cy": 454.7,
    "d": "M119.9 451.2L123.7 452.4L124.9 458.5L123.0 457.3L119.3 455.5L118.4 453.0Z"
  },
  {
    "name": "Koh Phi Phi",
    "region": "andaman",
    "corridor": "Andaman Coast",
    "href": "/koh-phi-phi",
    "cx": 71.9,
    "cy": 536.0,
    "d": "M70.9 533.1L72.7 532.6L73.8 534.8L72.5 537.6L71.1 539.8L70.2 538.0Z"
  },
  {
    "name": "Koh Samui",
    "region": "gulf",
    "corridor": "Gulf of Thailand Islands",
    "href": "/koh-samui",
    "cx": 121.0,
    "cy": 463.3,
    "d": "M124.4 460.8L123.2 466.2L121.2 468.0L117.8 468.5L116.8 461.1L118.4 460.4L122.3 461.3L123.6 460.2Z"
  },
  {
    "name": "Koh Tao",
    "region": "gulf",
    "corridor": "Gulf of Thailand Islands",
    "href": "/koh-tao",
    "cx": 114.0,
    "cy": 440.0,
    "d": "M114.9 437.6L115.8 440.6L114.2 442.8L112.2 441.7L112.9 437.3Z"
  },
  {
    "name": "Krabi",
    "region": "andaman",
    "corridor": "Andaman Coast",
    "href": "/krabi",
    "cx": 80.0,
    "cy": 519.3,
    "d": "M90.1 511.8L91.3 511.4L91.8 512.2L93.3 513.4L92.1 521.4L94.4 525.4L93.6 527.1L94.1 527.7L94.3 528.2L92.4 531.7L94.3 535.7L90.9 539.4L90.9 539.3L85.9 534.9L84.4 537.9L82.0 536.7L81.3 532.9L83.2 531.1L83.5 528.4L81.8 529.3L79.4 527.2L79.2 525.1L77.5 523.3L74.5 525.3L72.8 523.2L71.6 524.4L70.6 516.6L69.9 515.0L69.1 516.2L68.7 512.8L65.8 513.9L66.7 510.4L66.8 510.3L67.9 507.2L67.3 502.7L69.3 500.9L69.3 499.9L69.8 499.9L71.6 497.9L77.5 501.6L77.9 502.5L76.1 504.4L77.1 506.2L76.4 508.8L77.3 512.6L81.9 512.2L83.1 511.0ZM79.9 532.1L80.4 534.0L78.2 531.8Z"
  },
  {
    "name": "Lampang",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/destinations/northern-thailand",
    "cx": 99.0,
    "cy": 107.1,
    "d": "M108.0 59.4L108.1 60.4L108.9 67.6L111.7 74.2L113.4 74.8L114.2 76.9L118.1 77.7L124.3 84.1L125.2 84.6L125.6 85.4L124.7 87.7L125.2 94.1L122.8 95.4L120.6 101.2L113.0 108.7L109.5 114.8L106.3 116.8L104.4 116.5L95.5 126.8L93.1 127.2L95.0 130.8L99.2 128.9L99.5 128.7L99.7 129.4L98.8 133.8L97.4 134.5L98.1 137.1L97.2 139.8L99.8 145.1L97.5 149.6L95.7 149.9L94.2 147.9L93.3 147.8L91.9 145.5L91.2 142.2L89.4 142.3L87.3 144.8L81.4 141.8L82.0 137.6L81.1 134.2L81.2 133.6L81.5 133.6L82.9 133.2L83.2 130.6L85.6 127.0L85.0 125.6L87.3 125.3L87.9 123.7L84.4 119.6L81.3 107.8L84.8 106.7L90.1 98.3L93.1 97.0L93.2 96.1L93.5 95.9L94.8 93.0L93.5 92.0L95.2 86.8L93.6 82.5L95.4 81.1L95.7 77.6L96.6 77.0L97.7 76.8L101.8 74.0L103.1 71.6L102.3 70.2L103.8 64.7L104.1 57.7L105.8 56.2L107.9 58.6Z"
  },
  {
    "name": "Lamphun",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/destinations/northern-thailand",
    "cx": 79.7,
    "cy": 116.1,
    "d": "M93.2 96.1L93.1 97.0L90.1 98.3L84.8 106.7L81.3 107.8L84.4 119.6L87.9 123.7L87.3 125.3L85.0 125.6L85.6 127.0L83.2 130.6L82.9 133.2L81.5 133.6L81.2 133.6L79.9 132.5L77.0 132.5L75.6 136.4L73.6 138.1L69.7 138.7L68.8 131.9L70.3 131.0L70.4 129.5L69.2 127.6L70.8 127.6L74.3 129.3L75.8 128.8L77.2 124.9L75.1 119.2L73.1 118.5L72.6 108.1L68.1 105.4L69.1 103.9L68.8 100.4L77.8 96.1L81.1 90.5L82.6 91.0L86.4 89.0L88.1 89.1L89.8 91.8L89.3 93.5L93.0 95.9Z"
  },
  {
    "name": "Loei",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 185.1,
    "cy": 141.4,
    "d": "M204.1 109.0L202.7 112.0L202.1 114.1L202.0 115.6L200.7 118.6L201.9 124.3L200.8 128.6L201.4 131.5L202.5 130.3L204.4 134.3L204.6 134.7L205.4 137.0L203.6 139.6L199.1 140.6L200.7 145.5L197.7 150.1L198.9 152.5L203.3 154.2L205.8 157.5L201.3 160.2L202.5 162.8L202.6 163.1L202.0 163.6L194.7 166.8L191.5 168.0L189.8 168.3L188.6 167.7L188.4 161.7L185.5 156.5L182.2 158.7L178.4 155.3L172.8 155.8L168.4 153.7L166.8 156.7L165.1 157.2L165.0 161.2L164.0 162.2L162.7 162.3L162.6 161.6L161.2 160.7L161.1 158.4L163.8 149.2L159.6 145.1L156.3 144.5L155.4 139.4L157.6 135.8L159.4 136.1L165.4 139.6L169.9 134.3L175.3 130.5L176.1 129.5L175.5 128.7L178.1 127.8L178.7 129.1L182.2 126.2L181.3 125.4L182.8 124.7L183.0 123.1L183.9 123.6L185.4 122.0L189.0 121.3L191.5 114.7L196.0 116.2L202.9 109.0Z"
  },
  {
    "name": "Lop Buri",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/destinations/central-and-east",
    "cx": 154.5,
    "cy": 241.4,
    "d": "M170.5 226.5L172.0 227.7L172.0 228.4L171.2 236.4L175.2 237.5L178.1 245.3L171.2 251.0L168.1 250.0L167.8 249.9L167.8 249.7L165.3 246.5L163.2 246.0L159.7 247.6L158.3 250.2L156.8 250.2L155.1 248.8L153.6 244.7L151.5 245.3L149.0 249.7L144.6 252.5L144.0 254.0L142.8 253.7L141.3 253.1L140.9 252.8L140.1 252.2L139.8 251.9L139.3 251.2L139.9 250.4L137.6 243.0L138.7 241.2L137.8 237.8L138.0 237.5L138.4 236.7L142.6 229.3L150.2 221.1L149.8 219.7L153.3 220.4L159.2 220.3L165.2 223.9L169.3 223.7Z"
  },
  {
    "name": "Mae Hong Son",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/pai",
    "cx": 41.9,
    "cy": 91.3,
    "d": "M59.9 48.2L60.0 48.1L65.2 57.4L64.4 68.6L66.9 71.9L66.6 74.2L63.0 75.9L60.2 75.4L59.3 76.6L54.8 75.7L50.8 71.1L48.4 70.2L45.7 73.5L45.9 79.4L44.3 83.8L45.8 86.1L45.5 95.4L49.3 99.3L47.9 99.7L45.0 103.5L45.8 105.1L44.7 108.2L46.1 114.0L44.3 116.9L44.9 118.8L50.6 124.2L49.4 126.7L50.8 129.2L53.0 130.1L50.9 130.5L49.0 132.1L46.1 132.1L37.4 135.8L31.9 130.8L28.2 124.6L29.1 124.5L28.8 121.9L31.3 118.9L25.9 107.8L26.9 105.8L24.1 104.1L22.3 106.9L20.6 105.8L15.3 95.2L18.3 97.7L21.6 97.7L25.9 95.1L31.2 93.9L30.1 82.9L27.4 79.9L33.5 72.3L33.6 68.4L31.7 66.1L33.3 64.6L31.8 60.7L34.8 57.4L35.0 53.8L41.4 50.9L42.0 44.2L49.5 47.6L50.5 49.8Z"
  },
  {
    "name": "Maha Sarakham",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 247.7,
    "cy": 199.8,
    "d": "M260.3 190.7L260.4 190.7L258.4 193.9L259.2 202.3L256.8 211.0L253.6 211.4L251.3 215.4L254.5 218.5L256.5 218.3L256.8 220.0L256.1 222.5L253.8 223.5L248.7 221.7L244.1 220.3L242.9 219.5L243.0 217.6L238.6 212.8L240.0 211.2L238.2 208.8L237.4 207.8L237.0 206.7L236.0 199.4L233.9 196.2L233.7 187.9L237.2 183.7L237.1 181.1L243.1 178.3L246.0 173.6L245.9 173.0L246.4 173.1L247.4 173.4L246.7 184.0L250.5 183.8L251.3 182.8L256.0 187.8L257.5 191.4Z"
  },
  {
    "name": "Mukdahan",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 299.9,
    "cy": 176.0,
    "d": "M309.3 165.8L309.2 166.2L310.1 170.5L309.1 177.7L313.7 181.3L315.2 184.8L318.1 187.0L318.4 187.2L312.3 191.4L311.4 191.4L311.0 191.1L306.2 189.4L304.4 190.5L299.1 185.3L293.9 185.5L293.3 186.0L292.4 185.8L291.3 180.0L289.1 181.5L288.9 181.6L288.9 180.7L286.5 172.0L282.6 166.1L282.1 165.3L283.2 165.1L284.6 162.8L287.0 163.1L288.7 162.7L289.8 163.8L296.7 164.1L300.2 166.0L305.7 165.5L306.2 167.6L308.3 168.7L308.3 166.4Z"
  },
  {
    "name": "Nakhon Nayok",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/destinations/central-and-east",
    "cx": 167.8,
    "cy": 270.7,
    "d": "M176.4 263.4L176.6 263.7L180.0 267.0L180.3 269.6L177.5 270.4L176.0 269.7L175.7 271.6L172.0 274.9L172.9 278.3L169.1 278.5L165.5 281.1L165.7 282.0L162.7 281.8L156.8 282.4L156.3 282.6L156.7 279.9L156.6 272.0L157.9 270.6L158.2 268.6L159.6 269.0L161.6 267.4L162.4 264.1L167.3 266.4L169.7 261.4L169.7 261.2L170.5 261.4L171.2 260.3L172.9 261.3Z"
  },
  {
    "name": "Nakhon Pathom",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/destinations/central-and-east",
    "cx": 125.3,
    "cy": 284.8,
    "d": "M131.7 276.0L131.5 277.5L130.9 279.6L133.0 287.3L133.7 289.0L133.6 290.0L133.4 290.9L133.6 291.8L133.4 292.0L131.2 292.8L130.7 294.6L124.8 293.9L123.5 293.7L123.3 293.3L121.9 293.0L121.4 291.3L118.8 292.0L118.5 284.7L116.0 283.1L115.7 283.0L115.5 282.5L112.8 278.8L112.9 278.2L115.0 278.2L119.9 274.8L127.4 274.4L129.2 273.5L129.6 273.6L131.7 274.4Z"
  },
  {
    "name": "Nakhon Phanom",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 292.0,
    "cy": 141.8,
    "d": "M309.3 165.7L309.3 165.8L308.3 166.4L308.3 168.7L306.2 167.6L305.7 165.5L300.2 166.0L296.7 164.1L289.8 163.8L288.7 162.7L290.1 161.6L294.8 157.5L293.5 155.1L296.8 148.6L295.7 141.5L285.3 141.7L282.7 143.1L281.2 142.5L279.5 139.2L281.1 134.6L280.4 132.6L282.2 130.8L279.8 126.4L279.6 125.8L279.7 124.8L278.7 123.1L279.4 120.8L280.8 120.3L282.0 122.6L283.5 123.2L284.5 121.4L284.1 117.7L287.3 116.9L287.6 117.3L289.9 122.8L293.2 125.0L297.1 131.3L307.1 137.0L311.6 143.3L311.3 151.5L308.6 158.3Z"
  },
  {
    "name": "Nakhon Ratchasima",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/khao-yai",
    "cx": 204.9,
    "cy": 244.9,
    "d": "M213.0 207.1L213.5 208.0L216.8 211.7L227.4 210.7L228.5 212.7L230.0 213.0L231.1 213.9L231.2 215.2L231.5 217.8L232.9 219.3L236.4 219.1L240.0 221.3L237.6 224.2L239.5 225.3L238.5 226.5L238.9 231.9L232.7 234.6L230.7 237.0L229.7 240.6L227.9 241.9L224.4 242.5L220.6 241.3L222.0 242.6L222.5 247.4L219.7 247.8L217.4 245.9L220.0 253.9L219.1 258.0L220.2 260.8L222.3 262.5L224.3 269.1L223.0 272.8L223.4 274.7L223.1 274.9L221.1 276.0L221.5 277.1L220.2 277.2L219.3 274.9L216.9 274.4L211.3 275.6L208.9 275.0L207.6 273.2L206.2 275.2L202.8 274.1L201.9 273.2L201.2 272.6L197.7 269.2L199.2 266.7L198.3 265.3L197.1 266.1L195.4 264.7L194.5 265.9L190.5 266.6L190.0 267.9L185.1 263.3L180.9 263.2L179.0 262.0L177.5 263.4L176.4 263.4L172.9 261.3L171.2 260.3L170.5 261.4L169.7 261.2L169.2 260.6L167.5 258.7L168.3 257.0L167.8 249.9L168.1 250.0L171.2 251.0L178.1 245.3L175.2 237.5L171.2 236.4L172.0 228.4L172.0 227.7L174.2 228.7L176.6 231.3L182.5 229.6L191.9 224.5L195.2 224.4L195.8 222.4L198.4 220.7L198.0 217.5L201.4 213.1L203.2 214.7L205.6 212.2L206.2 209.9L208.3 208.8L209.3 209.3L212.6 207.1Z"
  },
  {
    "name": "Nakhon Sawan",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/destinations/northern-thailand",
    "cx": 119.3,
    "cy": 210.4,
    "d": "M150.1 202.1L150.4 202.0L150.5 203.3L152.1 204.8L153.5 214.5L150.1 218.9L149.8 219.7L150.2 221.1L142.6 229.3L138.4 236.7L138.0 237.5L135.6 236.5L133.4 233.4L132.7 233.2L130.8 228.2L128.8 225.5L125.1 222.8L123.8 222.9L122.7 222.9L122.3 221.8L116.3 218.3L114.7 214.1L112.8 214.5L108.3 212.3L101.4 217.0L99.7 217.1L94.9 213.1L87.9 208.7L86.2 208.6L85.5 208.6L85.6 207.7L84.0 205.6L83.8 204.6L84.4 203.9L88.8 201.9L91.6 203.8L94.4 202.7L99.0 203.5L102.2 202.6L105.2 204.2L107.3 208.0L109.5 206.5L113.3 198.6L116.0 196.3L118.6 187.3L120.2 185.4L120.8 185.9L122.2 192.1L124.0 193.5L127.1 201.0L129.0 202.2L131.7 202.9L132.6 201.5L137.1 202.4L144.3 201.2Z"
  },
  {
    "name": "Nakhon Si Thammarat",
    "region": "gulf",
    "corridor": "Gulf of Thailand Islands",
    "href": "/koh-samui",
    "cx": 110.1,
    "cy": 506.4,
    "d": "M134.0 527.9L126.2 531.1L125.6 533.5L124.8 533.2L122.4 532.7L118.8 529.3L110.5 531.2L110.3 531.5L109.9 531.0L109.8 525.7L104.9 526.1L101.0 530.6L96.6 529.9L95.4 528.3L94.1 527.7L93.6 527.1L94.4 525.4L92.1 521.4L93.3 513.4L91.8 512.2L91.3 511.4L90.5 510.4L92.1 506.0L91.9 503.4L93.8 504.2L98.5 500.9L98.6 499.3L101.5 495.6L101.8 490.8L104.1 488.0L108.0 487.6L108.1 486.2L109.8 485.4L110.4 482.3L111.9 482.3L111.8 479.9L109.8 478.5L111.4 471.9L111.7 472.0L112.6 471.4L114.6 472.6L115.9 475.1L117.8 484.6L117.5 490.2L119.1 500.7L122.0 503.1L124.3 508.0L126.1 509.5L127.8 509.2L127.0 504.9L125.6 504.4L127.6 504.9L129.2 507.1L131.2 512.4Z"
  },
  {
    "name": "Nan",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/destinations/northern-thailand",
    "cx": 150.1,
    "cy": 82.5,
    "d": "M162.1 101.7L163.0 102.5L156.9 107.5L155.8 111.5L150.6 116.6L143.3 115.6L140.9 117.0L137.4 117.2L137.2 117.0L137.3 116.6L136.5 112.3L138.6 111.0L141.9 99.1L139.7 97.5L136.8 97.8L135.7 94.0L136.5 91.8L135.0 90.6L136.2 87.5L134.2 84.9L134.4 84.5L134.7 83.4L137.1 79.5L140.3 78.2L138.7 76.9L139.4 74.8L143.1 75.7L142.8 73.2L145.5 71.6L144.0 66.7L144.6 63.9L141.4 62.8L140.7 61.1L143.9 57.4L143.2 56.2L143.7 55.5L145.6 54.8L150.3 57.2L155.1 51.9L160.2 52.0L165.1 53.9L168.4 52.9L170.1 54.1L170.1 56.8L167.8 58.5L166.9 61.6L168.5 63.6L169.2 71.1L173.1 76.1L169.0 82.0L168.3 87.9L169.4 90.8L166.5 93.2L166.3 95.0L163.0 97.1L161.3 100.2Z"
  },
  {
    "name": "Narathiwat",
    "region": "gulf",
    "corridor": "Gulf of Thailand Islands",
    "href": "/koh-samui",
    "cx": 186.8,
    "cy": 598.5,
    "d": "M188.8 583.5L190.7 586.5L202.7 596.4L202.2 603.0L197.2 607.7L196.3 612.6L191.9 617.5L189.0 615.6L186.5 616.5L185.3 612.8L183.1 610.7L181.3 610.7L180.0 611.3L179.4 604.8L175.3 598.6L177.6 589.8L181.4 588.9L184.5 584.9L184.0 584.3L184.2 583.4L183.4 581.7L185.7 581.3L187.0 583.4Z"
  },
  {
    "name": "Nong Bua Lam Phu",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 211.5,
    "cy": 152.2,
    "d": "M221.9 156.2L226.6 160.7L224.7 165.3L224.1 167.8L222.0 168.2L219.9 166.8L216.7 167.1L213.2 165.8L210.7 163.0L207.5 164.3L204.1 163.2L202.6 163.1L202.5 162.8L201.3 160.2L205.8 157.5L203.3 154.2L198.9 152.5L197.7 150.1L200.7 145.5L199.1 140.6L203.6 139.6L205.4 137.0L204.6 134.7L205.6 133.4L207.2 133.6L208.7 132.4L214.7 133.3L217.1 141.9L217.0 145.2L219.1 146.3L218.7 148.7L220.5 150.2L223.7 149.5L220.1 152.4Z"
  },
  {
    "name": "Nong Khai",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 233.9,
    "cy": 119.4,
    "d": "M256.8 118.1L256.6 118.2L254.6 118.5L255.7 122.6L255.3 123.1L253.5 123.6L251.6 124.5L249.9 122.6L247.5 123.6L246.2 125.8L241.8 122.3L239.0 124.9L237.5 122.7L234.9 122.4L233.5 125.4L234.1 128.0L233.3 130.1L229.3 133.9L226.2 134.2L223.9 133.1L224.0 130.3L221.2 127.9L218.0 127.3L215.7 122.5L212.8 119.7L207.9 116.9L205.9 118.0L205.5 116.5L202.9 114.8L202.1 114.1L202.7 112.0L204.1 109.0L205.9 109.1L212.0 115.6L217.5 118.6L223.6 119.5L223.4 124.2L226.9 125.4L226.5 123.2L233.6 118.8L237.7 117.2L241.0 118.1L242.4 116.2L242.3 112.6L245.0 110.9L245.7 108.0L251.2 105.9L251.3 105.6L251.4 108.1L253.8 108.7L254.3 110.0L252.0 112.9L252.3 114.5L255.4 117.0Z"
  },
  {
    "name": "Nonthaburi",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/destinations/central-and-east",
    "cx": 134.8,
    "cy": 281.3,
    "d": "M134.3 276.1L134.2 276.5L133.8 278.7L134.7 280.6L140.5 282.9L142.3 282.9L141.1 286.9L139.8 289.0L137.5 288.9L133.7 289.0L133.0 287.3L131.9 285.0L132.0 281.2L130.9 279.6L131.5 277.5L131.7 276.0L131.8 275.8L132.4 275.2L133.9 275.6Z"
  },
  {
    "name": "Pathum Thani",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/destinations/central-and-east",
    "cx": 147.3,
    "cy": 278.0,
    "d": "M156.6 272.0L156.7 279.9L156.3 282.6L156.3 282.8L155.6 283.0L147.3 284.1L143.6 283.1L142.3 282.9L140.5 282.9L134.7 280.6L134.2 276.5L134.3 276.1L138.6 276.1L144.4 275.7L146.5 274.0L153.1 270.9L154.8 270.1L156.0 270.7Z"
  },
  {
    "name": "Pattani",
    "region": "gulf",
    "corridor": "Gulf of Thailand Islands",
    "href": "/koh-samui",
    "cx": 174.8,
    "cy": 578.0,
    "d": "M188.8 583.5L187.0 583.4L185.7 581.3L183.4 581.7L184.2 583.4L184.0 584.3L183.1 584.7L180.7 582.6L173.5 584.5L172.2 582.7L172.0 579.4L168.8 582.6L164.9 581.3L164.1 580.9L163.0 580.5L161.6 577.0L162.8 571.9L167.7 571.8L169.8 570.1L174.1 571.2L173.1 569.5L170.5 568.4L171.7 568.0L180.9 571.8L182.6 573.0Z"
  },
  {
    "name": "Phang Nga",
    "region": "andaman",
    "corridor": "Andaman Coast",
    "href": "/khao-sok",
    "cx": 55.7,
    "cy": 494.3,
    "d": "M62.3 520.7L65.3 524.0L65.0 529.3L63.9 528.6L63.8 525.6ZM65.7 521.2L64.0 521.0L64.5 519.4L66.3 517.8ZM52.7 487.3L51.4 489.6L51.0 484.7L52.9 484.7ZM52.7 482.9L50.6 482.6L50.9 478.5L51.9 478.1L53.8 480.6ZM68.8 499.6L69.3 499.9L69.3 500.9L67.3 502.7L67.9 507.2L66.8 510.3L67.0 509.9L65.0 509.2L61.9 511.7L58.0 512.5L59.4 516.6L57.9 519.3L57.1 518.7L56.6 519.8L52.2 516.2L48.9 502.7L49.4 501.7L50.8 504.4L49.7 501.9L50.6 498.8L49.9 495.4L51.0 494.4L52.6 487.7L53.9 485.6L55.5 485.7L56.6 483.2L54.2 483.5L54.6 482.0L56.2 481.7L53.8 476.1L55.7 475.4L55.0 474.4L56.2 471.7L56.5 470.5L58.1 470.0L59.9 471.7L61.3 472.1L62.0 472.5L60.2 481.9L61.2 485.2L59.3 486.3L59.1 489.1L65.1 493.1L65.0 496.4L62.7 498.6L64.2 499.9ZM37.0 466.5L35.9 467.3L35.1 466.6L35.9 465.3ZM26.9 499.2L27.0 500.3L26.3 498.7ZM52.2 477.4L51.6 476.6L53.7 474.5Z"
  },
  {
    "name": "Phatthalung",
    "region": "gulf",
    "corridor": "Gulf of Thailand Islands",
    "href": "/koh-samui",
    "cx": 122.8,
    "cy": 544.1,
    "d": "M125.6 533.5L126.8 533.7L128.4 534.7L126.1 537.6L127.5 544.5L131.5 551.4L135.4 553.4L135.4 553.5L131.5 557.8L126.5 558.8L122.8 561.0L121.6 562.4L119.5 559.7L118.1 554.0L112.3 541.5L113.3 538.7L111.8 535.1L110.3 531.5L110.5 531.2L118.8 529.3L122.4 532.7L124.8 533.2Z"
  },
  {
    "name": "Phayao",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/destinations/northern-thailand",
    "cx": 129.4,
    "cy": 67.1,
    "d": "M142.9 56.7L143.2 56.2L143.9 57.4L140.7 61.1L141.4 62.8L144.6 63.9L144.0 66.7L145.5 71.6L142.8 73.2L143.1 75.7L139.4 74.8L138.7 76.9L140.3 78.2L137.1 79.5L134.7 83.4L134.4 84.5L130.0 84.1L125.8 84.2L125.2 84.6L124.3 84.1L118.1 77.7L114.2 76.9L113.4 74.8L111.7 74.2L108.9 67.6L108.1 60.4L108.0 59.4L108.8 59.3L116.8 57.2L116.9 60.7L117.8 61.2L121.1 59.2L123.6 59.4L125.9 57.5L127.8 51.8L133.8 49.6L135.9 47.4L136.3 47.9L138.8 55.0Z"
  },
  {
    "name": "Phetchabun",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/destinations/northern-thailand",
    "cx": 167.7,
    "cy": 186.8,
    "d": "M189.8 168.3L191.5 168.0L191.3 169.0L190.1 171.4L189.9 171.9L189.6 172.0L184.0 170.5L182.2 171.8L180.6 171.5L179.8 174.7L180.5 176.7L178.6 178.1L178.7 179.6L175.1 184.6L173.0 196.5L173.6 200.0L175.4 200.9L173.1 205.7L173.2 209.5L175.8 211.8L174.6 217.3L174.9 223.1L173.3 226.3L172.0 227.7L170.5 226.5L169.3 223.7L165.2 223.9L159.2 220.3L153.3 220.4L149.8 219.7L150.1 218.9L153.5 214.5L152.1 204.8L150.5 203.3L150.4 202.0L151.0 200.4L148.5 198.0L145.4 197.0L145.7 192.8L148.1 189.3L147.7 187.0L146.9 185.1L147.9 183.8L148.4 182.3L152.0 180.6L153.9 177.0L154.5 172.8L157.2 171.2L156.1 166.8L161.8 162.2L162.7 162.3L164.0 162.2L165.0 161.2L165.1 157.2L166.8 156.7L168.4 153.7L172.8 155.8L178.4 155.3L182.2 158.7L185.5 156.5L188.4 161.7L188.6 167.7Z"
  },
  {
    "name": "Phetchaburi",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/destinations/central-and-east",
    "cx": 104.6,
    "cy": 320.9,
    "d": "M114.8 308.1L115.0 308.9L114.8 310.5L116.0 311.8L116.7 310.3L118.9 309.6L119.1 311.0L123.4 315.3L124.6 319.2L119.9 330.1L118.9 336.4L113.5 336.7L111.0 338.6L107.5 338.8L105.5 340.1L100.3 338.3L96.8 339.2L96.7 338.8L89.6 333.0L86.8 325.1L87.3 322.5L84.4 320.0L84.8 314.5L87.6 313.4L88.1 312.9L91.6 315.7L93.6 314.5L94.6 312.2L98.9 314.2L106.0 313.4L108.4 309.0L112.2 308.1Z"
  },
  {
    "name": "Phichit",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/destinations/northern-thailand",
    "cx": 135.0,
    "cy": 190.7,
    "d": "M144.1 182.5L146.9 185.1L147.7 187.0L148.1 189.3L145.7 192.8L145.4 197.0L148.5 198.0L151.0 200.4L150.4 202.0L150.1 202.1L144.3 201.2L137.1 202.4L132.6 201.5L131.7 202.9L129.0 202.2L127.1 201.0L124.0 193.5L122.2 192.1L120.8 185.9L120.2 185.4L120.0 185.1L120.2 183.1L121.7 179.0L122.4 178.9L125.0 178.3L129.8 175.0L131.8 178.4L141.6 177.3Z"
  },
  {
    "name": "Phitsanulok",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/destinations/northern-thailand",
    "cx": 139.0,
    "cy": 159.0,
    "d": "M158.4 129.6L158.3 129.9L155.6 134.2L156.2 135.5L157.6 135.8L155.4 139.4L156.3 144.5L159.6 145.1L163.8 149.2L161.1 158.4L161.2 160.7L162.6 161.6L162.7 162.3L161.8 162.2L156.1 166.8L157.2 171.2L154.5 172.8L153.9 177.0L152.0 180.6L148.4 182.3L147.9 183.8L146.9 185.1L144.1 182.5L141.6 177.3L131.8 178.4L129.8 175.0L125.0 178.3L122.4 178.9L121.7 179.0L121.4 178.1L120.1 176.3L117.1 175.3L116.2 172.9L116.6 171.2L117.8 170.6L115.9 168.9L118.4 164.3L121.3 164.3L121.7 162.9L125.6 162.3L125.5 159.7L117.5 153.5L117.1 151.8L119.5 151.9L119.7 151.7L120.8 151.2L121.8 151.8L128.6 150.4L130.7 148.6L130.2 145.8L132.1 143.5L138.5 141.4L140.6 142.1L143.5 141.3L150.1 135.7L155.0 129.7L156.6 130.4Z"
  },
  {
    "name": "Ayutthaya",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/ayutthaya",
    "cx": 140.1,
    "cy": 265.7,
    "d": "M144.0 254.0L143.3 256.1L144.8 258.5L151.0 257.9L150.7 263.9L151.9 265.3L151.4 267.6L152.9 267.9L153.1 269.9L153.1 270.9L146.5 274.0L144.4 275.7L138.6 276.1L134.3 276.1L133.9 275.6L131.8 275.8L131.7 276.0L131.7 274.4L129.6 273.6L129.2 273.5L130.3 272.1L131.6 265.1L130.6 262.2L130.5 260.9L131.0 260.8L136.9 260.0L137.4 262.6L140.2 262.2L140.8 253.3L140.9 252.8L141.3 253.1L142.8 253.7Z"
  },
  {
    "name": "Phrae",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/destinations/northern-thailand",
    "cx": 121.7,
    "cy": 109.7,
    "d": "M130.0 84.1L134.4 84.5L134.2 84.9L136.2 87.5L135.0 90.6L136.5 91.8L135.7 94.0L136.8 97.8L139.7 97.5L141.9 99.1L138.6 111.0L136.5 112.3L137.3 116.6L137.2 117.0L136.3 117.4L133.8 122.0L131.3 119.3L125.6 123.5L120.5 124.6L118.5 126.6L117.0 125.7L116.3 125.7L113.3 125.9L110.1 129.0L107.1 126.0L104.6 125.1L101.2 126.6L99.5 128.7L99.2 128.9L95.0 130.8L93.1 127.2L95.5 126.8L104.4 116.5L106.3 116.8L109.5 114.8L113.0 108.7L120.6 101.2L122.8 95.4L125.2 94.1L124.7 87.7L125.6 85.4L125.2 84.6L125.8 84.2Z"
  },
  {
    "name": "Phuket",
    "region": "andaman",
    "corridor": "Andaman Coast",
    "href": "/phuket",
    "cx": 55.1,
    "cy": 526.7,
    "d": "M57.6 529.3L58.2 528.7L58.5 530.0L56.9 530.9L56.8 532.9L54.7 532.2L53.9 534.7L52.6 534.4L51.7 530.3L52.4 529.3L51.1 528.3L51.9 527.3L52.0 524.0L52.5 517.6L54.1 518.4L54.7 520.9L55.3 520.5L57.1 522.0L57.8 521.3L58.5 522.0L57.6 525.7L56.8 526.5Z"
  },
  {
    "name": "Prachin Buri",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 185.6,
    "cy": 276.8,
    "d": "M201.2 272.6L201.9 273.2L201.6 275.4L199.0 278.5L196.3 279.3L196.3 282.2L194.6 283.5L194.0 286.9L196.1 288.6L195.6 291.2L194.9 292.0L194.3 292.1L192.2 291.8L189.9 288.8L188.1 289.2L187.6 290.7L183.5 289.6L182.5 291.0L173.9 286.4L168.5 285.9L166.3 286.9L166.3 283.4L165.7 282.0L165.5 281.1L169.1 278.5L172.9 278.3L172.0 274.9L175.7 271.6L176.0 269.7L177.5 270.4L180.3 269.6L180.0 267.0L176.6 263.7L176.4 263.4L177.5 263.4L179.0 262.0L180.9 263.2L185.1 263.3L190.0 267.9L190.5 266.6L194.5 265.9L195.4 264.7L197.1 266.1L198.3 265.3L199.2 266.7L197.7 269.2Z"
  },
  {
    "name": "Prachuap Khiri Khan",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/hua-hin",
    "cx": 103.0,
    "cy": 369.6,
    "d": "M100.7 403.2L96.8 404.9L91.3 404.8L86.8 402.9L86.3 401.5L86.7 401.1L89.2 398.7L90.4 395.0L95.2 387.7L98.1 382.0L98.6 378.0L102.3 377.0L104.8 373.5L105.7 369.8L103.0 367.5L103.5 363.3L101.3 361.2L102.4 356.9L98.7 357.0L99.5 354.7L96.1 343.3L96.9 339.8L96.8 339.2L100.3 338.3L105.5 340.1L107.5 338.8L111.0 338.6L113.5 336.7L118.9 336.4L118.9 336.8L120.9 346.7L119.7 351.3L121.2 354.4L113.7 365.4L113.2 372.8L110.6 374.1L106.2 381.7L103.3 389.4L104.0 395.1L101.7 395.4L100.4 397.6Z"
  },
  {
    "name": "Ranong",
    "region": "andaman",
    "corridor": "Andaman Coast",
    "href": "/phuket",
    "cx": 66.5,
    "cy": 448.3,
    "d": "M57.6 454.7L56.8 455.8L57.0 453.8L57.4 453.0ZM69.9 459.1L70.8 460.1L70.8 460.6L71.8 462.5L67.9 465.9L68.0 467.3L67.1 467.4L67.7 470.0L64.3 469.8L61.8 471.2L61.3 472.1L59.9 471.7L58.1 470.0L56.5 470.5L56.8 469.2L59.2 462.2L60.4 463.1L62.1 461.5L59.4 460.0L61.4 458.1L60.6 455.5L62.6 455.8L63.5 454.3L61.2 454.4L61.2 453.0L64.2 450.2L62.8 451.6L61.4 450.5L62.8 448.6L63.9 448.8L64.5 446.2L66.1 445.8L64.8 444.6L69.6 434.5L72.4 423.4L70.7 418.4L71.1 416.7L73.2 413.4L75.8 412.1L75.9 411.7L77.7 413.4L77.0 415.6L79.8 419.3L79.4 422.0L76.9 425.0L77.0 427.0L78.8 429.3L76.5 435.4L78.3 439.4L76.9 443.1L73.7 446.0L71.6 446.3L66.5 452.4L67.3 457.8ZM59.4 449.6L59.2 452.5L58.4 451.9L58.5 449.8Z"
  },
  {
    "name": "Ratchaburi",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/destinations/central-and-east",
    "cx": 108.3,
    "cy": 298.3,
    "d": "M123.3 293.3L123.5 293.7L123.4 295.3L122.0 299.9L121.9 301.0L121.4 301.0L117.3 300.7L115.4 306.0L114.8 308.1L112.2 308.1L108.4 309.0L106.0 313.4L98.9 314.2L94.6 312.2L93.6 314.5L91.6 315.7L88.1 312.9L88.2 312.9L86.8 292.4L86.5 292.0L90.6 290.3L94.8 290.9L99.4 289.0L102.2 290.7L107.9 288.0L112.4 288.3L115.2 283.3L115.7 283.0L116.0 283.1L118.5 284.7L118.8 292.0L121.4 291.3L121.9 293.0Z"
  },
  {
    "name": "Rayong",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 178.2,
    "cy": 325.5,
    "d": "M187.6 316.1L187.4 316.9L188.5 320.3L189.9 321.2L189.6 323.3L191.1 323.6L192.9 326.0L192.6 331.2L191.4 333.8L191.2 333.7L188.1 333.4L185.6 335.7L178.6 336.5L177.1 338.0L172.9 336.1L163.6 334.5L159.7 335.8L159.2 336.2L160.2 329.9L163.9 325.2L162.8 321.5L163.5 320.6L166.8 320.7L167.2 318.4L171.0 319.6L172.7 318.6L175.6 320.8L178.3 320.3L179.9 318.7L182.8 318.0L183.5 316.2L186.3 315.5Z"
  },
  {
    "name": "Roi Et",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 274.4,
    "cy": 201.8,
    "d": "M293.3 186.0L292.2 188.6L290.0 189.6L288.2 192.6L283.3 195.5L283.4 200.0L279.9 200.2L279.6 202.8L280.7 204.6L279.6 207.4L282.1 206.5L282.0 205.5L283.6 206.4L284.2 211.4L285.4 211.4L287.6 215.3L284.8 216.4L284.3 217.0L283.8 217.3L278.9 222.6L278.6 223.3L278.3 223.0L274.7 220.8L270.7 222.1L263.2 221.0L260.1 222.3L256.9 222.0L256.1 222.5L256.8 220.0L256.5 218.3L254.5 218.5L251.3 215.4L253.6 211.4L256.8 211.0L259.2 202.3L258.4 193.9L260.4 190.7L260.7 190.6L262.8 191.0L263.6 190.1L265.2 191.3L266.3 191.0L265.7 190.1L268.3 190.2L269.3 186.7L267.5 183.7L272.2 180.2L280.8 181.2L281.5 183.1L285.7 181.1L288.2 181.5L288.9 181.6L289.1 181.5L291.3 180.0L292.4 185.8Z"
  },
  {
    "name": "Sa Kaeo",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 210.3,
    "cy": 288.8,
    "d": "M223.1 274.9L223.4 274.7L223.7 274.9L228.1 275.4L236.1 274.0L236.1 274.6L234.3 279.9L230.5 283.4L227.5 290.5L221.3 294.2L223.5 296.8L220.2 298.4L213.0 298.5L212.2 299.5L212.8 310.3L212.9 310.4L210.2 313.5L206.7 311.5L205.1 313.7L201.7 315.1L200.1 309.5L199.6 307.8L199.1 305.6L197.6 302.1L199.4 301.2L199.4 297.9L196.7 297.7L195.3 294.1L194.9 292.0L195.6 291.2L196.1 288.6L194.0 286.9L194.6 283.5L196.3 282.2L196.3 279.3L199.0 278.5L201.6 275.4L201.9 273.2L202.8 274.1L206.2 275.2L207.6 273.2L208.9 275.0L211.3 275.6L216.9 274.4L219.3 274.9L220.2 277.2L221.5 277.1L221.1 276.0Z"
  },
  {
    "name": "Sakon Nakhon",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 269.5,
    "cy": 138.4,
    "d": "M279.0 126.1L279.6 125.8L279.8 126.4L282.2 130.8L280.4 132.6L281.1 134.6L279.5 139.2L281.2 142.5L282.7 143.1L285.3 141.7L295.7 141.5L296.8 148.6L293.5 155.1L294.8 157.5L290.1 161.6L288.7 162.7L287.0 163.1L284.6 162.8L283.2 165.1L282.1 165.3L281.5 164.8L280.0 164.4L276.7 167.4L271.0 162.9L270.4 160.0L265.2 156.9L265.3 156.7L265.6 156.5L265.5 154.3L262.9 151.9L258.0 149.1L255.5 149.6L250.3 147.7L249.3 145.9L251.1 142.8L250.2 140.9L251.0 138.0L252.9 134.8L255.3 134.0L255.5 128.9L254.1 126.6L254.5 124.5L255.8 124.4L255.2 123.6L255.3 123.1L255.7 122.6L254.6 118.5L256.6 118.2L256.8 118.1L256.9 118.0L258.5 117.0L258.6 115.7L260.8 115.1L264.7 117.2L264.1 118.7L265.9 119.8L268.8 121.3L269.7 119.9L269.7 122.9L270.7 123.9L275.3 122.8L276.7 126.4L278.1 127.1Z"
  },
  {
    "name": "Samut Prakan",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/destinations/central-and-east",
    "cx": 146.6,
    "cy": 296.7,
    "d": "M153.6 293.4L154.4 293.3L157.0 294.3L158.0 295.9L153.8 302.0L152.7 301.7L146.2 300.3L143.9 298.9L144.1 296.6L143.6 299.8L142.5 300.7L138.9 301.3L138.8 297.7L140.0 297.1L140.2 294.4L142.7 292.8L144.1 293.1L143.6 294.3L144.5 294.8L147.4 294.8L148.7 292.5Z"
  },
  {
    "name": "Samut Sakhon",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/destinations/central-and-east",
    "cx": 129.1,
    "cy": 298.1,
    "d": "M136.3 301.5L135.5 301.5L133.8 301.9L131.3 300.5L129.8 302.1L124.9 303.7L123.9 304.2L123.5 303.0L121.9 301.0L122.0 299.9L123.4 295.3L123.5 293.7L124.8 293.9L130.7 294.6L131.2 292.8L133.4 292.0L133.6 291.8L134.1 294.7L135.9 296.6Z"
  },
  {
    "name": "Samut Songkhram",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/attractions/damnoen-saduak-and-amphawa-floating-markets",
    "cx": 119.3,
    "cy": 306.1,
    "d": "M121.4 301.0L121.9 301.0L123.5 303.0L123.9 304.2L123.2 304.5L122.0 305.1L121.3 306.6L120.5 306.4L121.0 306.6L120.7 308.0L118.9 308.9L118.9 309.6L116.7 310.3L116.0 311.8L114.8 310.5L115.0 308.9L114.8 308.1L115.4 306.0L117.3 300.7L119.3 301.5Z"
  },
  {
    "name": "Saraburi",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/destinations/central-and-east",
    "cx": 157.4,
    "cy": 259.2,
    "d": "M167.8 249.7L167.8 249.9L168.3 257.0L167.5 258.7L169.2 260.6L169.7 261.2L169.7 261.4L167.3 266.4L162.4 264.1L161.6 267.4L159.6 269.0L158.2 268.6L157.9 270.6L156.6 272.0L156.0 270.7L154.8 270.1L153.1 270.9L153.1 269.9L152.9 267.9L151.4 267.6L151.9 265.3L150.7 263.9L151.0 257.9L144.8 258.5L143.3 256.1L144.0 254.0L144.6 252.5L149.0 249.7L151.5 245.3L153.6 244.7L155.1 248.8L156.8 250.2L158.3 250.2L159.7 247.6L163.2 246.0L165.3 246.5Z"
  },
  {
    "name": "Satun",
    "region": "andaman",
    "corridor": "Andaman Coast",
    "href": "/koh-lipe",
    "cx": 112.2,
    "cy": 574.5,
    "d": "M90.6 583.5L88.5 585.2L87.0 584.3ZM107.2 586.6L104.5 583.1L106.4 578.4L106.8 577.4L108.7 584.2ZM121.1 563.9L122.3 563.6L122.6 563.9L125.2 568.9L128.9 570.8L128.3 578.4L128.2 578.3L127.0 578.6L127.1 583.8L125.5 588.9L124.0 587.1L124.5 585.2L122.9 586.3L120.1 582.5L119.0 582.7L118.9 580.0L115.2 575.8L107.9 571.1L108.1 568.8L109.1 568.5L107.7 567.2L107.7 565.1L110.4 561.0L110.3 560.9L113.3 560.3L113.7 562.0L115.9 563.3L117.6 560.5ZM93.0 586.1L91.6 583.9L93.2 583.9ZM105.2 562.7L103.5 562.4L103.2 561.2Z"
  },
  {
    "name": "Si Sa Ket",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 296.2,
    "cy": 244.7,
    "d": "M295.3 228.3L295.8 228.4L296.1 228.4L302.1 230.3L306.0 229.6L307.6 231.9L307.1 232.6L308.4 233.0L306.5 234.5L306.7 241.1L307.8 242.9L311.5 244.4L311.6 247.7L315.5 254.1L313.3 254.2L312.2 257.9L313.8 260.9L313.0 262.5L314.4 262.7L315.5 264.7L314.8 264.6L309.8 262.8L307.5 264.2L306.7 263.1L305.7 264.1L303.4 263.7L300.7 266.1L289.0 264.4L287.2 265.3L286.6 264.3L284.8 265.8L282.1 265.6L281.0 266.2L281.7 254.1L279.5 251.0L279.2 248.0L275.9 246.2L279.9 238.4L278.1 233.3L278.3 229.3L282.2 225.5L281.6 223.6L279.2 223.3L278.6 223.3L278.9 222.6L283.8 217.3L284.3 217.0L285.0 218.4L289.3 225.0L294.6 227.0Z"
  },
  {
    "name": "Sing Buri",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/destinations/central-and-east",
    "cx": 133.7,
    "cy": 241.8,
    "d": "M138.0 237.5L137.8 237.8L138.7 241.2L137.6 243.0L139.9 250.4L139.3 251.2L137.6 251.0L134.0 248.4L131.1 248.3L129.6 248.6L128.9 247.5L128.6 242.3L128.8 241.8L130.5 242.0L132.6 240.0L131.0 238.9L132.5 236.8L131.2 235.4L132.3 233.3L132.7 233.2L133.4 233.4L135.6 236.5Z"
  },
  {
    "name": "Songkhla",
    "region": "gulf",
    "corridor": "Gulf of Thailand Islands",
    "href": "/koh-samui",
    "cx": 139.6,
    "cy": 562.5,
    "d": "M162.8 571.9L161.6 577.0L163.0 580.5L164.1 580.9L164.3 582.6L161.3 587.5L157.1 589.2L156.6 593.9L153.1 594.7L153.2 594.4L152.4 590.0L149.5 588.3L149.4 586.8L145.4 588.8L135.8 585.6L133.5 584.2L131.3 578.5L128.5 578.6L128.3 578.4L128.9 570.8L125.2 568.9L122.6 563.9L122.3 563.6L121.6 562.4L122.8 561.0L126.5 558.8L131.5 557.8L135.4 553.5L135.5 554.4L137.4 556.1L136.0 557.1L137.7 559.6L140.1 560.6L142.5 560.2L143.8 558.8L143.7 557.0L151.5 567.5L154.2 567.7L160.0 572.0ZM135.0 532.5L137.9 546.7L143.2 558.2L137.3 555.2L135.9 543.1L133.3 542.7L132.2 544.8L131.2 544.5L131.4 542.6L133.3 541.0L133.1 537.3L131.9 534.0L128.8 534.3L128.4 534.7L126.8 533.7L125.6 533.5L126.2 531.1L134.0 527.9Z"
  },
  {
    "name": "Sukhothai",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/sukhothai",
    "cx": 109.3,
    "cy": 148.5,
    "d": "M113.3 125.9L116.3 125.7L116.6 125.9L119.5 130.9L119.2 133.3L117.6 135.0L121.8 140.4L120.4 141.7L121.1 145.1L119.3 148.1L119.8 149.9L119.7 151.7L119.5 151.9L117.1 151.8L117.5 153.5L125.5 159.7L125.6 162.3L121.7 162.9L121.3 164.3L118.4 164.3L115.9 168.9L117.8 170.6L116.6 171.2L115.9 170.6L114.5 169.2L108.2 169.4L102.8 166.0L101.3 163.3L95.6 163.8L94.5 163.0L94.2 162.9L91.4 160.2L93.2 152.3L93.3 147.8L94.2 147.9L95.7 149.9L97.5 149.6L99.8 145.1L97.2 139.8L98.1 137.1L97.4 134.5L98.8 133.8L99.7 129.4L99.5 128.7L101.2 126.6L104.6 125.1L107.1 126.0L110.1 129.0Z"
  },
  {
    "name": "Suphan Buri",
    "region": "central",
    "corridor": "Bangkok & Central Plains",
    "href": "/destinations/central-and-east",
    "cx": 113.3,
    "cy": 253.3,
    "d": "M108.8 241.3L109.5 241.6L112.4 242.0L119.1 243.7L122.0 242.8L122.2 241.5L126.6 243.0L128.8 241.8L128.6 242.3L128.9 247.5L129.6 248.6L129.1 249.0L129.3 254.5L128.2 257.8L130.0 260.9L130.5 260.9L130.6 262.2L131.6 265.1L130.3 272.1L129.2 273.5L127.4 274.4L119.9 274.8L115.0 278.2L112.9 278.2L112.6 277.4L111.4 276.7L111.1 274.0L113.4 270.6L113.5 259.5L116.1 257.9L114.3 256.1L115.1 254.7L112.0 253.2L106.8 248.0L102.3 248.3L101.7 251.1L98.9 252.6L97.9 249.4L95.9 249.5L92.2 246.6L93.0 243.6L91.8 240.1L91.8 240.0L92.2 239.1L93.6 237.0L96.9 238.6L97.3 240.0L103.0 241.7L105.9 242.2L106.3 240.3Z"
  },
  {
    "name": "Surat Thani",
    "region": "gulf",
    "corridor": "Gulf of Thailand Islands",
    "href": "/koh-samui",
    "cx": 83.9,
    "cy": 483.7,
    "d": "M108.6 463.4L107.2 463.4L108.5 462.5ZM86.5 452.5L89.6 462.5L93.6 468.6L90.1 470.9L90.8 475.1L95.7 476.7L99.6 476.4L102.0 473.1L111.4 471.9L109.8 478.5L111.8 479.9L111.9 482.3L110.4 482.3L109.8 485.4L108.1 486.2L108.0 487.6L104.1 488.0L101.8 490.8L101.5 495.6L98.6 499.3L98.5 500.9L93.8 504.2L91.9 503.4L92.1 506.0L90.5 510.4L91.3 511.4L90.1 511.8L83.1 511.0L81.9 512.2L77.3 512.6L76.4 508.8L77.1 506.2L76.1 504.4L77.9 502.5L77.5 501.6L71.6 497.9L69.8 499.9L69.3 499.9L68.8 499.6L64.2 499.9L62.7 498.6L65.0 496.4L65.1 493.1L59.1 489.1L59.3 486.3L61.2 485.2L60.2 481.9L62.0 472.5L61.3 472.1L61.8 471.2L64.3 469.8L67.7 470.0L67.1 467.4L68.0 467.3L67.9 465.9L71.8 462.5L70.8 460.6L70.8 460.1L71.6 458.9L72.4 456.6L77.0 454.8L82.0 454.8L86.5 452.3Z"
  },
  {
    "name": "Surin",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 263.8,
    "cy": 240.1,
    "d": "M253.8 223.5L256.1 222.5L256.9 222.0L260.1 222.3L263.2 221.0L270.7 222.1L274.7 220.8L278.3 223.0L278.6 223.3L279.2 223.3L281.6 223.6L282.2 225.5L278.3 229.3L278.1 233.3L279.9 238.4L275.9 246.2L279.2 248.0L279.5 251.0L281.7 254.1L281.0 266.2L276.0 265.9L274.0 266.8L266.3 265.0L266.1 263.2L264.8 262.7L263.2 264.3L261.3 263.6L257.3 265.6L250.4 266.4L249.1 266.8L249.7 262.3L248.7 256.4L250.9 249.4L257.1 242.7L256.9 240.1L258.0 238.5L257.1 232.4L259.3 227.4L254.1 225.6L249.7 227.3L247.1 224.9L246.1 225.1L243.8 221.6L244.1 220.3L248.7 221.7Z"
  },
  {
    "name": "Tak",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/destinations/northern-thailand",
    "cx": 70.4,
    "cy": 166.7,
    "d": "M79.9 132.5L81.2 133.6L81.1 134.2L82.0 137.6L81.4 141.8L87.3 144.8L89.4 142.3L91.2 142.2L91.9 145.5L93.3 147.8L93.2 152.3L91.4 160.2L94.2 162.9L94.5 163.0L94.0 164.0L92.5 169.7L90.6 172.6L90.4 177.0L84.8 180.0L81.0 179.6L80.2 180.4L81.3 183.0L81.1 194.2L81.8 198.0L83.5 199.4L83.7 203.2L83.8 204.6L84.0 205.6L85.6 207.7L85.5 208.6L85.5 209.6L84.8 214.5L82.4 217.6L83.4 220.0L83.0 224.0L80.6 230.5L79.9 231.0L78.3 229.7L76.5 228.8L69.8 219.9L67.4 214.8L62.6 212.5L62.5 211.0L64.2 200.2L62.7 197.3L65.3 197.3L68.0 194.1L73.1 194.7L76.1 188.7L76.9 183.7L74.4 180.0L72.3 183.9L68.8 187.6L67.4 187.5L66.1 180.3L63.4 176.7L63.3 174.7L59.2 169.7L59.4 168.2L61.6 166.5L60.5 164.8L61.9 164.5L61.3 162.8L57.6 157.3L52.9 155.8L52.7 154.1L51.7 154.1L52.1 152.9L45.0 146.1L44.6 143.3L42.4 141.9L40.7 138.2L38.4 136.8L37.4 135.8L46.1 132.1L49.0 132.1L50.9 130.5L53.0 130.1L52.7 130.8L51.4 132.0L51.3 134.8L53.1 135.2L53.8 137.1L54.3 145.9L58.0 148.3L63.6 146.5L62.3 137.5L63.3 135.6L65.3 135.1L65.2 131.5L67.0 128.6L68.8 127.9L69.2 127.6L70.4 129.5L70.3 131.0L68.8 131.9L69.7 138.7L73.6 138.1L75.6 136.4L77.0 132.5Z"
  },
  {
    "name": "Trang",
    "region": "andaman",
    "corridor": "Andaman Coast",
    "href": "/phuket",
    "cx": 104.0,
    "cy": 547.9,
    "d": "M98.4 555.9L96.4 557.8L95.7 557.9L96.0 554.9ZM109.9 531.0L110.3 531.5L111.8 535.1L113.3 538.7L112.3 541.5L118.1 554.0L119.5 559.7L121.6 562.4L122.3 563.6L121.1 563.9L117.6 560.5L115.9 563.3L113.7 562.0L113.3 560.3L110.3 560.9L110.1 560.6L107.6 561.1L107.4 559.2L105.1 560.6L102.9 558.1L102.4 555.3L104.7 550.8L102.5 553.8L101.5 553.4L100.9 550.4L99.4 554.7L95.7 553.1L94.1 550.5L94.3 546.7L92.5 545.5L92.3 540.8L90.6 540.5L91.1 539.9L90.9 539.4L94.3 535.7L92.4 531.7L94.3 528.2L94.1 527.7L95.4 528.3L96.6 529.9L101.0 530.6L104.9 526.1L109.8 525.7Z"
  },
  {
    "name": "Trat",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/koh-chang",
    "cx": 221.3,
    "cy": 349.9,
    "d": "M214.1 348.1L213.9 347.7L214.7 345.9L213.0 344.0L212.9 339.6L214.2 338.1L216.2 339.2L215.5 334.9L217.3 332.6L219.5 331.9L219.0 332.3L219.1 335.3L223.2 337.4L230.0 344.5L228.2 348.3L227.6 356.6L236.1 371.9L236.1 376.7L235.3 371.7L230.6 366.3L230.2 361.8L224.9 356.1L225.7 355.8L223.8 353.3L221.9 354.8L222.9 360.3L218.6 356.2L211.3 354.4L210.2 350.5L212.3 350.4Z"
  },
  {
    "name": "Ubon Ratchathani",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 319.2,
    "cy": 231.6,
    "d": "M317.1 265.0L315.5 264.7L314.4 262.7L313.0 262.5L313.8 260.9L312.2 257.9L313.3 254.2L315.5 254.1L311.6 247.7L311.5 244.4L307.8 242.9L306.7 241.1L306.5 234.5L308.4 233.0L307.1 232.6L307.6 231.9L306.0 229.6L302.1 230.3L296.1 228.4L295.8 228.4L296.1 227.1L296.5 224.2L294.7 223.8L294.3 222.3L295.2 218.4L298.5 218.3L299.6 216.6L299.5 216.2L302.9 217.2L304.5 217.0L305.5 215.3L304.7 214.4L305.9 214.0L308.4 216.8L310.5 217.0L311.5 219.3L313.6 219.3L314.7 220.8L315.8 220.2L316.5 215.0L319.7 207.2L319.6 204.7L321.1 203.1L320.3 199.2L323.1 195.3L328.3 197.1L335.6 198.8L333.2 202.5L335.2 207.4L336.7 208.8L341.4 209.4L344.3 212.2L342.9 222.1L337.8 225.6L338.7 226.8L341.0 226.7L341.3 228.9L337.3 232.3L336.5 234.5L336.8 236.1L339.5 237.3L340.8 239.8L342.4 240.4L340.1 242.7L340.7 244.0L339.4 245.0L339.7 246.6L338.3 248.7L339.0 257.8L335.4 263.3L325.0 267.3L322.9 271.4L320.8 272.0L317.9 268.5L318.0 265.7Z"
  },
  {
    "name": "Udon Thani",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 233.6,
    "cy": 138.0,
    "d": "M253.5 123.6L255.3 123.1L255.2 123.6L255.8 124.4L254.5 124.5L254.1 126.6L255.5 128.9L255.3 134.0L252.9 134.8L251.0 138.0L250.2 140.9L251.1 142.8L249.3 145.9L250.3 147.7L255.5 149.6L258.0 149.1L262.9 151.9L265.5 154.3L265.6 156.5L265.3 156.7L265.2 156.4L262.6 154.4L260.6 155.4L256.8 165.5L256.3 163.3L253.4 161.5L248.9 160.0L244.9 160.5L244.0 162.0L237.7 164.9L232.8 163.4L232.8 159.4L228.3 155.4L226.9 160.2L226.6 160.7L221.9 156.2L220.1 152.4L223.7 149.5L220.5 150.2L218.7 148.7L219.1 146.3L217.0 145.2L217.1 141.9L214.7 133.3L208.7 132.4L207.2 133.6L205.6 133.4L204.6 134.7L204.4 134.3L202.5 130.3L201.4 131.5L200.8 128.6L201.9 124.3L200.7 118.6L202.0 115.6L202.1 114.1L202.9 114.8L205.5 116.5L205.9 118.0L207.9 116.9L212.8 119.7L215.7 122.5L218.0 127.3L221.2 127.9L224.0 130.3L223.9 133.1L226.2 134.2L229.3 133.9L233.3 130.1L234.1 128.0L233.5 125.4L234.9 122.4L237.5 122.7L239.0 124.9L241.8 122.3L246.2 125.8L247.5 123.6L249.9 122.6L251.6 124.5Z"
  },
  {
    "name": "Uthai Thani",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/destinations/northern-thailand",
    "cx": 101.1,
    "cy": 227.8,
    "d": "M122.3 221.8L122.7 222.9L122.7 223.6L121.6 224.1L123.3 226.2L122.7 229.3L121.0 228.1L116.0 228.4L111.1 227.1L109.2 228.4L110.4 232.8L112.8 236.4L109.5 240.0L109.7 241.1L109.5 241.6L108.8 241.3L106.3 240.3L105.9 242.2L103.0 241.7L97.3 240.0L96.9 238.6L93.6 237.0L92.2 239.1L91.8 240.0L90.6 240.3L86.3 239.1L83.6 239.5L80.6 236.7L80.2 232.1L79.9 231.0L80.6 230.5L83.0 224.0L83.4 220.0L82.4 217.6L84.8 214.5L85.5 209.6L85.5 208.6L86.2 208.6L87.9 208.7L94.9 213.1L99.7 217.1L101.4 217.0L108.3 212.3L112.8 214.5L114.7 214.1L116.3 218.3Z"
  },
  {
    "name": "Uttaradit",
    "region": "north",
    "corridor": "Northern Highlands",
    "href": "/destinations/northern-thailand",
    "cx": 138.3,
    "cy": 128.5,
    "d": "M158.4 129.6L156.6 130.4L155.0 129.7L150.1 135.7L143.5 141.3L140.6 142.1L138.5 141.4L132.1 143.5L130.2 145.8L130.7 148.6L128.6 150.4L121.8 151.8L120.8 151.2L119.7 151.7L119.8 149.9L119.3 148.1L121.1 145.1L120.4 141.7L121.8 140.4L117.6 135.0L119.2 133.3L119.5 130.9L116.6 125.9L116.3 125.7L117.0 125.7L118.5 126.6L120.5 124.6L125.6 123.5L131.3 119.3L133.8 122.0L136.3 117.4L137.2 117.0L137.4 117.2L140.9 117.0L143.3 115.6L150.6 116.6L155.8 111.5L156.9 107.5L163.0 102.5L163.4 102.8L166.3 104.5L165.2 107.7L166.6 109.7L165.7 112.6L166.7 115.5L160.1 122.4L158.5 128.9Z"
  },
  {
    "name": "Yala",
    "region": "gulf",
    "corridor": "Gulf of Thailand Islands",
    "href": "/koh-samui",
    "cx": 167.7,
    "cy": 596.0,
    "d": "M183.1 584.7L184.0 584.3L184.5 584.9L181.4 588.9L177.6 589.8L175.3 598.6L179.4 604.8L180.0 611.3L175.7 613.0L170.0 615.6L168.5 619.9L164.3 621.7L158.7 615.4L160.7 611.1L163.2 609.4L163.8 603.4L162.2 600.5L163.6 599.2L163.6 597.4L159.1 595.8L157.3 597.1L153.5 597.3L153.1 594.8L153.1 594.7L156.6 593.9L157.1 589.2L161.3 587.5L164.3 582.6L164.1 580.9L164.9 581.3L168.8 582.6L172.0 579.4L172.2 582.7L173.5 584.5L180.7 582.6Z"
  },
  {
    "name": "Yasothon",
    "region": "east",
    "corridor": "Eastern Seaboard & Isan",
    "href": "/destinations/central-and-east",
    "cx": 292.9,
    "cy": 206.9,
    "d": "M311.0 191.1L311.4 191.4L311.4 192.3L303.6 194.3L301.5 196.0L297.5 203.1L296.6 206.7L296.0 210.6L297.9 215.6L299.5 216.2L299.6 216.6L298.5 218.3L295.2 218.4L294.3 222.3L294.7 223.8L296.5 224.2L296.1 227.1L295.8 228.4L295.3 228.3L294.6 227.0L289.3 225.0L285.0 218.4L284.3 217.0L284.8 216.4L287.6 215.3L285.4 211.4L284.2 211.4L283.6 206.4L282.0 205.5L282.1 206.5L279.6 207.4L280.7 204.6L279.6 202.8L279.9 200.2L283.4 200.0L283.3 195.5L288.2 192.6L290.0 189.6L292.2 188.6L293.3 186.0L293.9 185.5L299.1 185.3L304.4 190.5L306.2 189.4Z"
  }
];

export function regionForPath(path: string): RegionSlug {
  if (/chiang-mai|chiang-rai|pai|sukhothai|northern/.test(path)) return 'north';
  if (/phuket|krabi|phi-phi|lanta|lipe|khao-lak|khao-sok|andaman/.test(path)) return 'andaman';
  if (/samui|phangan|tao|ang-thong/.test(path)) return 'gulf';
  if (/pattaya|koh-chang|koh-kood|khao-yai|ubon|isan/.test(path)) return 'east';
  return 'central';
}
