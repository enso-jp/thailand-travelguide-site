import {
  stayLink,
  stayAreaLink,
  hotelSearchLink,
  flightLink,
  trainLink,
  transferLink,
  klookTours,
  klookIslandHopping,
  klookTickets,
  klookRailFerry,
} from './partners';
import type { Affiliate, Page } from './content';

function stay(title: string, kicker: string, body: string, href: string, photo: string, cta = 'Search stays'): Affiliate {
  return { title, kicker, body, href, cta, photo, partner: 'stay' };
}

function klook(title: string, kicker: string, body: string, href: string, photo: string, cta = 'See tickets'): Affiliate {
  return { title, kicker, body, href, cta, photo, partner: 'klook' };
}

function flights(title: string, kicker: string, body: string, href: string, photo: string): Affiliate {
  return { title, kicker, body, href, cta: 'Search flights', photo, partner: 'flights' };
}

function trains(title: string, kicker: string, body: string, href: string, photo: string): Affiliate {
  return { title, kicker, body, href, cta: 'Search trains', photo, partner: 'trains' };
}

function transfer(title: string, kicker: string, body: string, href: string, photo: string): Affiliate {
  return { title, kicker, body, href, cta: 'Book transfer', photo, partner: 'transfer' };
}

export const wave3Pages: Page[] = [
  {
    path: '/get-there/bangkok-to-koh-phangan',
    title: 'Bangkok to Koh Phangan',
    description:
      'Koh Phangan has no airport. Fly to Samui then boat to Thong Sala, or take the Bangkok sleeper to Chumphon and the morning catamaran.',
    lede: 'Koh Phangan is the Gulf island north of Samui, known for west-coast bays and one Full Moon beach. There is no airport. Fly to Samui and boat to Thong Sala, or sleep on the Chumphon train and take the morning catamaran.',
    schema: 'Article',
    crumbs: [
      { name: 'Get there', href: '/get-there' },
      { name: 'Bangkok to Koh Phangan', href: '/get-there/bangkok-to-koh-phangan' },
    ],
    facts: [
      { label: 'Fast path', value: 'BKK or DMK to USM, then Lomprayah to Thong Sala' },
      { label: 'Night path', value: 'Sleeper to Chumphon, catamaran from Thung Makham Noi' },
      { label: 'Island pier', value: 'Thong Sala; Haad Rin is a different boat' },
      { label: 'Season', value: 'Easier January to September; swell can delay boats' },
    ],
    chips: ['Thong Sala', 'USM or Chumphon', 'Lower Gulf'],
    photo: '/photos/koh-phangan.jpg',
    paragraphs: [
      'Everyone lands at a pier. Thong Sala on the southwest is the useful one. Lomprayah, Seatran Discovery, Songserm, Raja, and Boonsiri each use a named berth. Read the operator on the ticket. Haad Rin boats are for Full Moon, not a normal arrival.',
      'The short day: fly into Samui Airport (USM), ride to the Samui boat pier, then the Lomprayah catamaran to Thong Sala in about 30 minutes (Seatran takes about 45). The cheap night: a Lomprayah bus from Khaosan or Pinklao to Thung Makham Noi in Chumphon, then a morning catamaran that often calls at Koh Tao. The train version sleeps better. Board at Krung Thep Aphiwat, the main Bangkok station, then take a booked van to the pier.',
    ],
    sections: [
      {
        id: 'ways',
        title: 'Two paths: fly and boat, or train and boat',
        table: {
          headers: ['Mode', 'Time', 'Cabin or seat', 'Notes'],
          rows: [
            [
              'Flight to Samui, then island boat',
              'About 70 minutes in the air, then 1 to 2 hours of transfer and sea',
              'Bangkok Airways Economy or Blue Ribbon business on larger jets. Low-cost Economy from Don Mueang when that hop exists',
              'Samui Airport is privately run, so fares run high. Price the whole day to the pier, not just the flight.',
            ],
            [
              'Lomprayah VIP or regular bus plus catamaran',
              'About 12 to 13 hours overnight from Khaosan or Pinklao',
              'Recliner coach, then open-deck catamaran seats. No berths on the boat.',
              'Office at 154 Thanon Ram Buttri near Khaosan, plus a Pinklao desk. Check-in about 30 minutes before.',
            ],
            [
              'SRT sleeper to Chumphon, van to Thung Makham Noi, catamaran',
              'About 7 hours on the train, then 45 minutes by van, then 2 to 3 hours at sea via Tao',
              '1st class AC berth, 2nd class AC berth, 2nd class AC seat, or 3rd class fan seat',
              'Trains 37, 31, 83, 85, 173, and 167 are the useful night sets. Confirm the number on SRT.',
            ],
            [
              'Flight to Surat Thani (URT) or Chumphon (CJM), then van and boat',
              'Half day after you land',
              'Low-cost Economy. Add a checked bag on the ticket',
              'URT vans run to Donsak or the Chumphon pier depending on the ticket. Do not mix operators at the kerb.',
            ],
          ],
        },
      },
      {
        id: 'piers',
        title: 'Piers and operators',
        paragraphs: [
          'On Samui, Lomprayah uses Nathon and the Maenam / Pralarn area. Seatran Discovery uses Bangrak. Raja uses Lipa Noi. A ticket that says "Samui" without a pier is not finished. Book the hotel pickup or a Trip.com car to the named pier.',
          'On Chumphon, Lomprayah\'s own pier is Thung Makham Noi (also written Tung Makham Noi). Boonsiri and some slow boats use nearby mainland berths such as Matapon. They are not the same desk. Songserm is slower and cheaper. Seatran is the heavier Gulf ferry. Schedules move with weather and Full Moon weeks.',
        ],
      },
      {
        id: 'season',
        title: 'When the boat is the risk',
        paragraphs: [
          'This is Lower Gulf water. January to September is the easier sea. October to December is when catamarans cancel first.',
        ],
        bullets: [
          '**Buffer night:** Keep one spare night before an international flight out of BKK or DMK.',
          '**Same-day exit:** Do not stack a Phangan arrival onto a long-haul departure.',
          '**Swell days:** Confirm the catamaran board the morning you travel.',
        ],
      },
    ],
    portraits: [
      { title: 'Koh Phangan', href: '/koh-phangan', photo: '/photos/koh-phangan.jpg' },
      { title: 'Bangkok to Koh Tao', href: '/get-there/bangkok-to-koh-tao', photo: '/photos/koh-tao.jpg' },
      { title: 'Bangkok to Koh Samui', href: '/get-there/bangkok-to-koh-samui', photo: '/photos/koh-samui.jpg' },
      { title: 'Trains and ferries', href: '/plan/trains-and-ferries', photo: '/photos/chiang-mai.jpg' },
    ],
    affiliates: [
      flights('Flights to USM', 'Trip.com', 'BKK to Samui when you want the short day.', flightLink('BKK', 'USM'), '/photos/koh-samui.jpg'),
      flights('DMK to USM', 'Trip.com', 'Price the Don Mueang hop when it exists.', flightLink('DMK', 'USM'), '/photos/koh-samui.jpg'),
      trains('Sleeper to Chumphon', 'Trip.com', 'Krung Thep Aphiwat, not Hua Lamphong, for the southbound night sets.', trainLink('Bangkok', 'Chumphon'), '/photos/bts.jpg'),
      klook('Lomprayah to Thong Sala', 'Rail and ferry', 'Book the afternoon before. Full Moon weeks sell out.', klookRailFerry('Lomprayah Koh Phangan'), '/photos/koh-phangan.jpg'),
      stay('Phangan first night', 'Name the bay', 'Thong Nai Pan, Srithanu, or the west coast. Not Haad Rin unless the party is the trip.', stayLink('koh-phangan'), '/photos/koh-phangan.jpg'),
    ],
    faqs: [
      {
        q: 'Which path for a first trip?',
        a: 'Fly to USM and boat the same day only if you land before about 14:00 and the sea is flat. Otherwise sleep one night on Samui. The Chumphon sleeper is the better overnight if you already like trains.',
      },
      {
        q: 'Thong Sala or Haad Rin?',
        a: 'Thong Sala. Haad Rin is the Full Moon beach. Landing there with a suitcase on an ordinary Tuesday is a wasted songthaew.',
      },
      {
        q: 'Do you need Koh Tao as well?',
        a: 'Only if you are diving. The Chumphon catamaran often calls at Mae Haad. That is a change of boat, not a reason to stay.',
      },
    ],
  },
  {
    path: '/get-there/bangkok-to-koh-tao',
    title: 'Bangkok to Koh Tao',
    description:
      'Koh Tao is the Gulf dive island past Phangan. There is no airport, so take a Samui boat or the Chumphon sleeper plus catamaran to Mae Haad.',
    lede: 'Koh Tao is the dive island past Phangan. There is no airport. Everyone lands at Mae Haad. Fly to Samui and boat north if Samui is already on the ticket. Take the Chumphon train plus catamaran if Tao is the only stop.',
    schema: 'Article',
    crumbs: [
      { name: 'Get there', href: '/get-there' },
      { name: 'Bangkok to Koh Tao', href: '/get-there/bangkok-to-koh-tao' },
    ],
    facts: [
      { label: 'Island pier', value: 'Mae Haad, west coast' },
      { label: 'Closest mainland', value: 'Thung Makham Noi, Chumphon' },
      { label: 'Via Samui', value: 'USM, then Lomprayah via Phangan' },
      { label: 'Arrival fee', value: '20 THB environmental charge at the pier' },
    ],
    chips: ['Dive island', 'Mae Haad pier', 'No airport'],
    photo: '/photos/koh-tao.jpg',
    paragraphs: [
      'There is no airport. Mae Haad is the west-coast pier. Lomprayah, Seatran Discovery, and Songserm use adjacent berths. Boonsiri uses its own nearby pier. A 20 THB environmental charge is collected on arrival. Songthaews to Sairee or Chalok cost more than the fee. Agree the fare before you climb in.',
      'If Tao is the only stop, the Chumphon path is the clean one: sleeper or night bus to the mainland, morning boat, Sairee by lunch. If you already fly USM for Samui or Phangan, stay on the island boats and do not backtrack through Chumphon.',
    ],
    sections: [
      {
        id: 'ways',
        title: 'Ways to go',
        table: {
          headers: ['Mode', 'Time', 'Cabin or seat', 'Notes'],
          rows: [
            [
              'SRT to Chumphon plus Lomprayah catamaran',
              'Night on the train, about 1 hour 45 minutes on the 07:00 or 13:15 catamaran',
              '1st or 2nd class AC berth on the train; open catamaran seat on the boat',
              'Lomprayah also lists a slower 05:45 ferry. Steadier in a swell.',
            ],
            [
              'Lomprayah through-ticket from Khaosan or Pinklao',
              'Overnight coach, boat about 08:15 to 08:45',
              'Regular or VIP recliner, then catamaran',
              'The return through-ticket leaves Mae Haad late morning and is back at Pinklao about 20:30.',
            ],
            [
              'Flight to USM, Lomprayah via Thong Sala',
              'About 70 minutes in the air, then 1.5 to 2 hours at sea',
              'Bangkok Airways Economy or Blue Ribbon business; catamaran seat',
              'Samui boats usually call at Phangan. Do not plan a same-day Open Water confined session.',
            ],
            [
              'Flight to CJM, van to the pier',
              'Useful only on a morning Bangkok-CJM hop',
              'Low-cost Economy. Buy the checked bag with the ticket.',
              'Lomprayah sells an airport van. A midday landing often means the afternoon boat, not the 07:00.',
            ],
          ],
        },
      },
      {
        id: 'piers',
        title: 'Do not mix Chumphon piers',
        paragraphs: [
          'Thung Makham Noi is Lomprayah. Matapon and other Chumphon berths belong to other desks. A Grab that says "Chumphon pier" is not a plan. Write the operator name in the pin.',
          'October to December is when Tao cancels first. It sits farther north and more open than Phangan. Fast boats fail before slow ferries. Keep a buffer before you must be in Bangkok.',
        ],
      },
    ],
    portraits: [
      { title: 'Koh Tao', href: '/koh-tao', photo: '/photos/koh-tao.jpg' },
      { title: 'Bangkok to Koh Phangan', href: '/get-there/bangkok-to-koh-phangan', photo: '/photos/koh-phangan.jpg' },
      { title: 'Bangkok to Koh Samui', href: '/get-there/bangkok-to-koh-samui', photo: '/photos/koh-samui.jpg' },
      { title: 'Domestic flights', href: '/plan/domestic-flights-and-baggage', photo: '/photos/bts.jpg' },
    ],
    affiliates: [
      flights('Flights to USM', 'Trip.com', 'When Samui is already on the ticket.', flightLink('BKK', 'USM'), '/photos/koh-samui.jpg'),
      flights('Flights to Chumphon', 'Trip.com', 'CJM only if the landing time still makes a boat.', flightLink('BKK', 'CJM'), '/photos/koh-tao.jpg'),
      trains('Bangkok to Chumphon', 'Trip.com', 'Book a berth. Third class is a night you will feel at the dive shop.', trainLink('Bangkok', 'Chumphon'), '/photos/bts.jpg'),
      klook('Mae Haad boats', 'Rail and ferry', 'Lomprayah first. Seatran and Songserm if the catamaran is sold out.', klookRailFerry('Lomprayah Koh Tao'), '/photos/koh-tao.jpg'),
      stay('Sairee or Mae Haad', 'Trip.com', 'Sairee for dinner. Mae Haad if the boat is at 07:00.', stayLink('koh-tao'), '/photos/koh-tao.jpg'),
    ],
    faqs: [
      {
        q: 'Is the Chumphon path better than Samui?',
        a: 'Yes if Tao is the only island. Yes if the Samui flight is very expensive. No if you already land on Samui for a bay week.',
      },
      {
        q: 'Can you dive the afternoon you land?',
        a: 'Confined water maybe. An open-water boat the same day you came off a swell is how people skip the first dive. Sleep, start the course at 08:00.',
      },
      {
        q: 'Which boat in October?',
        a: 'Prefer the slower ferry if a catamaran is bouncing. Keep a night of slack.',
      },
    ],
  },
  {
    path: '/get-there/bangkok-to-krabi',
    title: 'Bangkok to Krabi: 75-min KBV flight plus Ao Nang transfer',
    description:
      'Fly Bangkok to Krabi (KBV) in about 75 minutes, often 1,200 to 4,500 THB, then 30 to 50 minutes to Ao Nang or a longtail to Railay.',
    lede: 'Krabi is known for Ao Nang beaches and the Railay cliffs. Fly to Krabi Airport (KBV). The night train is not the first-trip move.',
    schema: 'Article',
    crumbs: [
      { name: 'Get there', href: '/get-there' },
      { name: 'Bangkok to Krabi', href: '/get-there/bangkok-to-krabi' },
    ],
    facts: [
      { label: 'Flight', value: 'About 75 minutes, BKK or DMK to KBV. Often 1,200-4,500 THB ($35-130) in 2026' },
      { label: 'Then', value: '30 to 50 minutes to Ao Nang; longtail to Railay' },
      { label: 'Season', value: 'Easier November to April' },
      { label: 'Cabin', value: 'Low-cost Economy, or Bangkok Airways Economy / Blue Ribbon business' },
    ],
    chips: ['KBV', 'Ao Nang', 'Andaman'],
    photo: '/photos/krabi.jpg',
    paragraphs: [
      'Krabi Airport sits north of Krabi Town, not on the beach. Ao Nang is a 30 to 50 minute car depending on the causeway. Railay is a longtail from Ao Nang or from the Klong Jilad side, not a taxi to the sand. Tell the driver the beach or the pier, not "Krabi". 2026 published BKK-KBV or DMK-KBV seats often sit at 1,200 to 4,500 THB ($35 to $130) one way.',
      'Thai AirAsia and Nok use Don Mueang. Thai Vietjet and Bangkok Airways use Suvarnabhumi. Match the Bangkok airport you already hold. A cross-town airport change can erase the flight.',
    ],
    sections: [
      {
        id: 'ways',
        title: 'Ways to go',
        table: {
          headers: ['Mode', 'Time', 'Cabin or seat', 'Notes'],
          rows: [
            [
              'BKK-KBV',
              'About 75 minutes',
              'Thai Vietjet Economy; Bangkok Airways Economy or Blue Ribbon on Airbus days',
              'Buy the checked bag on Vietjet with the ticket. Boutique Lounge is included on many PG fares.',
            ],
            [
              'DMK-KBV',
              'About 75 minutes',
              'AirAsia or Nok Economy. Cabin bag is a combined 7 kg on most low-cost fares',
              'The first-trip default when you already sleep near Don Mueang.',
            ],
            [
              'Night bus to Krabi Town',
              'About 12 hours',
              'VIP or regular recliner',
              'Exists. Fly unless the fare is a story you want to tell.',
            ],
            [
              'Southbound train toward Surat, then van',
              'A long night plus a morning van',
              'SRT berth, then minivan',
              'Not the Krabi move. Use it only if Khao Sok or Surat is already the night.',
            ],
          ],
        },
      },
      {
        id: 'after',
        title: 'After you land',
        paragraphs: [
          'Book a Trip.com airport car if you land after 20:00 or you are going to Railay. Shared vans dump you in Ao Nang or Town and call it done. From Ao Nang, longtails to Railay East or West leave from the beach and from Nopparat Thara. In the southwest monsoon, treat the last boat as optional.',
          'Do not boat to Phi Phi the same afternoon you landed. Sleep on the Krabi side first. Lanta is a separate morning: see Krabi to Koh Lanta.',
        ],
      },
    ],
    portraits: [
      { title: 'Krabi', href: '/krabi', photo: '/photos/krabi.jpg' },
      { title: 'Krabi to Koh Lanta', href: '/get-there/krabi-to-koh-lanta', photo: '/photos/krabi.jpg' },
      { title: 'Phuket to Krabi', href: '/get-there/phuket-to-krabi-phi-phi', photo: '/photos/phuket.jpg' },
      { title: 'When to go', href: '/plan/when-to-go', photo: '/photos/phuket.jpg' },
    ],
    affiliates: [
      flights('BKK to KBV', 'Trip.com', 'Suvarnabhumi to Krabi when that is already your Bangkok airport.', flightLink('BKK', 'KBV'), '/photos/krabi.jpg'),
      flights('DMK to KBV', 'Trip.com', 'Don Mueang to Krabi on the low-cost side.', flightLink('DMK', 'KBV'), '/photos/krabi.jpg'),
      transfer('KBV airport car', 'Trip.com', 'Name Ao Nang, Railay pier, or Town. Not just Krabi.', transferLink('KBV'), '/photos/krabi.jpg'),
      stay('Ao Nang or Railay', 'Trip.com', 'Ao Nang if you want a road. Railay if the cliff pocket is the point.', stayLink('krabi'), '/photos/krabi.jpg'),
      klook('Phi Phi and four islands', 'Island hopping', 'Morning boats in season. Cancel when the Andaman is up.', klookIslandHopping('Krabi'), '/photos/krabi.jpg'),
    ],
    faqs: [
      {
        q: 'Krabi or Phuket airport?',
        a: 'KBV if Ao Nang, Railay, or Lanta is the base. HKT if the west-coast Phuket beaches are the base. Do not land at the wrong one to save a few hundred baht.',
      },
      {
        q: 'Can you reach Railay without a boat?',
        a: 'No useful road. The longtail is the last mile. In a wet afternoon, sleep Ao Nang and go at 08:00.',
      },
      {
        q: 'Is the night bus worth it?',
        a: 'Almost never on a first trip. The flight is the day you get back.',
      },
    ],
  },
  {
    path: '/get-there/krabi-to-koh-lanta',
    title: 'Krabi to Koh Lanta',
    description:
      'Koh Lanta is the long, quieter Andaman island south of Krabi. Boats land at Saladan in the dry season. The road and car ferry run all year.',
    lede: 'Koh Lanta is the long Andaman island south of Krabi, known for west-coast beaches and a slower pace than Phi Phi. In season, boat to Saladan; all year, take the road and the car ferry from Hua Hin pier on the Krabi side, which is in Krabi province, not the gulf resort town.',
    schema: 'Article',
    crumbs: [
      { name: 'Get there', href: '/get-there' },
      { name: 'Krabi to Koh Lanta', href: '/get-there/krabi-to-koh-lanta' },
    ],
    facts: [
      { label: 'Passenger pier', value: 'Saladan, north tip of Lanta Yai' },
      { label: 'Krabi Town boats', value: 'Klong Jilad, mainly November to April' },
      { label: 'Ao Nang boats', value: 'Nopparat Thara; some speedboats year-round' },
      { label: 'Road backup', value: 'Hua Hin pier on the Krabi side to Khlong Mak, Lanta Noi' },
    ],
    chips: ['Saladan', 'Car ferry all year', 'Andaman'],
    photo: '/photos/krabi.jpg',
    paragraphs: [
      'Koh Lanta Yai is a long west-facing island. Boats land at Saladan. Hotels sit down a single west-coast road. Book a pickup when you book the room. A tuk-tuk at Saladan is not a Bangkok habit. All year, the road and the car ferry from Hua Hin pier on the Krabi side still work.',
      'From Krabi Town, passenger boats leave Klong Jilad mainly November to April. From Ao Nang they leave Nopparat Thara. Bundhaya and Andaman Wave Master are the names you will see. From May to October those passenger boats thin out or stop. The road still works.',
    ],
    sections: [
      {
        id: 'ways',
        title: 'Ways to go',
        table: {
          headers: ['Mode', 'Time', 'Seat', 'Notes'],
          rows: [
            [
              'Klong Jilad ferry to Saladan',
              'About 2 hours',
              'Open-deck or indoor ferry bench',
              'November to April. No useful October departure on the Town boats.',
            ],
            [
              'Nopparat Thara or Railay East speedboat',
              'About 1 to 1.5 hours',
              'Speedboat bench. Wet bags in the nose',
              'Bundhaya lists a late-morning run that can hold in the wet months. Confirm the week you travel.',
            ],
            [
              'Airport or Town van plus car ferry',
              'About 2 to 2.5 hours from KBV, longer in December queues',
              'Minivan seat. Scooter on the ferry if you already ride',
              'Hua Hin pier on the Krabi side (Ban Hua Hin, Ko Klang) leads to Khlong Mak on Lanta Noi, then the Siri Lanta bridge onto Lanta Yai.',
            ],
            [
              'Private car from KBV',
              'About 2 hours plus the ferry wait',
              'Charter',
              'The ferry has no useful fixed timetable. It leaves when the deck is full, roughly 06:00 to 22:00.',
            ],
          ],
        },
      },
      {
        id: 'ferry',
        title: 'The car ferry people confuse',
        paragraphs: [
          'Hua Hin pier on the Krabi side is not the gulf resort of the same name. If the map pin sits in Prachuap Khiri Khan you have the wrong province. Songserm Tran Service runs the short crossing, about 15 minutes, up to about 45 cars. December and January queues can add hours. Leave slack if you have a KBV flight the same day.',
          'A mainland-to-Lanta Noi road bridge was contracted in 2026 and is not open. Until it is, every road journey still boards a ferry.',
        ],
      },
    ],
    portraits: [
      { title: 'Koh Lanta', href: '/koh-lanta', photo: '/photos/koh-lanta.jpg' },
      { title: 'Bangkok to Krabi', href: '/get-there/bangkok-to-krabi', photo: '/photos/krabi.jpg' },
      { title: 'Phuket to Krabi', href: '/get-there/phuket-to-krabi-phi-phi', photo: '/photos/phuket.jpg' },
      { title: 'Monsoon notes', href: '/plan/monsoon-and-burn-season', photo: '/photos/phuket.jpg' },
    ],
    affiliates: [
      transfer('KBV to Lanta', 'Trip.com', 'A car is the monsoon backup. Name the beach, not just Lanta.', transferLink('KBV'), '/photos/krabi.jpg'),
      stay('Klong Dao or Kantiang', 'Trip.com', 'North for dinner. South for the bay.', stayLink('koh-lanta'), '/photos/krabi.jpg'),
      stay('Klong Dao hotels', 'North-west default', 'Closest useful beach to Saladan.', stayAreaLink('klong-dao'), '/photos/krabi.jpg'),
      klook('Saladan boats', 'Rail and ferry', 'Town and Ao Nang passenger boats in season.', klookRailFerry('Koh Lanta ferry Krabi'), '/photos/krabi.jpg'),
      klook('Rok and four islands', 'Island hopping', 'Morning boats November to April.', klookIslandHopping('Koh Lanta'), '/photos/krabi.jpg'),
    ],
    faqs: [
      {
        q: 'Boat or car ferry in August?',
        a: 'Car ferry. Treat a passenger boat as a bonus if it still sails. Confirm the hotel is open before you book a green-season rate.',
      },
      {
        q: 'Can you day-trip Lanta from Ao Nang?',
        a: 'The transfer eats the morning. Stay four nights if Lanta is the south, two if it is a pause after Krabi.',
      },
      {
        q: 'Where do you land?',
        a: 'Saladan for passenger boats. Khlong Mak on Lanta Noi for the car ferry, then the bridge. They are not interchangeable pins.',
      },
    ],
  },
  {
    path: '/get-there/phuket-to-koh-samui',
    title: 'Phuket to Koh Samui',
    description:
      'This hop links Andaman Phuket to Gulf Samui. Fly Bangkok Airways in about 55 minutes, or take a van to Donsak and a ferry.',
    lede: 'Phuket and Samui face different seas. The useful hop is a Bangkok Airways flight of about 55 minutes. The cheap path is a van to Donsak plus a ferry. You will arrive late.',
    schema: 'Article',
    crumbs: [
      { name: 'Get there', href: '/get-there' },
      { name: 'Phuket to Koh Samui', href: '/get-there/phuket-to-koh-samui' },
    ],
    facts: [
      { label: 'Direct flight', value: 'Bangkok Airways HKT-USM, about 55 minutes' },
      { label: 'Cabin', value: 'Economy on this hop; Blue Ribbon lounge upgrade is extra' },
      { label: 'Road and ferry', value: 'Phuket to Donsak, then Raja, Seatran, or Lomprayah' },
      { label: 'Season split', value: 'Two coasts. Do not treat this as one monsoon' },
    ],
    chips: ['HKT-USM', 'Donsak', 'Two coasts'],
    photo: '/photos/koh-samui.jpg',
    paragraphs: [
      'Phuket and Samui face different seas. The Andaman is easier November to April. The Lower Gulf is easier January to September. Crossing them is a transport problem, not a beach hop. The useful air answer is Bangkok Airways, the only regular HKT-USM nonstop, about 55 minutes on ATR or similar. Kayak-style inventories list Economy only on this sector. Blue Ribbon Club lounge access at HKT or USM is a paid upgrade from the Boutique Lounge, not a cabin on the plane.',
      'The land answer is a morning van from the Lomprayah Phuket Town office or Phuket Bus Terminal 2 to Donsak, then a boat to Nathon, Bangrak, or Lipa Noi. Read the arrival pier. Chaweng is not next to Nathon.',
    ],
    sections: [
      {
        id: 'ways',
        title: 'Ways to go',
        table: {
          headers: ['Mode', 'Time', 'Cabin or seat', 'Notes'],
          rows: [
            [
              'Bangkok Airways HKT-USM',
              'About 55 minutes',
              'Economy. 7 kg cabin bag typical on ATR; 20 kg checked on many PG fares',
              'This is the first-trip move when both islands are already booked.',
            ],
            [
              'Lomprayah bus plus catamaran via Laem Thuat, Donsak',
              'About 6.5 to 7 hours',
              'Coach seat, then catamaran to Nathon',
              'Morning desks from the Phuket Town office. Same company on both legs.',
            ],
            [
              'Phantip or Terminal 2 van plus Seatran or Raja',
              'About 7 to 10 hours',
              'Van seat, then car ferry or discovery ferry',
              'Seatran often lands Bangrak. Raja lands Lipa Noi. Cheaper, later, more stops.',
            ],
            [
              'Self-drive to Donsak plus car ferry',
              'About 3.5 to 4 hours of road, then 1.5 to 2 hours of ferry',
              'Your rental, if the contract allows an island',
              'Confirm the car can board. Vehicles queue in arrival order.',
            ],
          ],
        },
      },
      {
        id: 'piers',
        title: 'Donsak is several desks',
        paragraphs: [
          'Donsak is a mainland strip, not one pier. Lomprayah uses Laem Thuat. Raja and Seatran use their own ramps. A Grab to "Donsak pier" is how people miss a boat. Write the operator.',
          'If you are already going to Khao Sok, do not do Phuket-Samui as a same-day add-on. Sleep at the lake or in the village, then choose one coast.',
        ],
      },
    ],
    portraits: [
      { title: 'Koh Samui', href: '/koh-samui', photo: '/photos/koh-samui.jpg' },
      { title: 'Phuket', href: '/phuket', photo: '/photos/phuket.jpg' },
      { title: 'Phuket to Khao Sok', href: '/get-there/phuket-to-khao-sok', photo: '/photos/khao-sok.jpg' },
      { title: 'Bangkok to Koh Samui', href: '/get-there/bangkok-to-koh-samui', photo: '/photos/koh-samui.jpg' },
    ],
    affiliates: [
      flights('HKT to USM', 'Trip.com', 'Bangkok Airways is the usual nonstop.', flightLink('HKT', 'USM'), '/photos/koh-samui.jpg'),
      transfer('USM airport car', 'Trip.com', 'Chaweng is close. The south coast still wants a booked car.', transferLink('USM'), '/photos/koh-samui.jpg'),
      klook('Donsak boats', 'Rail and ferry', 'Lomprayah to Nathon, or Seatran and Raja if you are saving the fare.', klookRailFerry('Donsak ferry Samui'), '/photos/koh-samui.jpg'),
      stay('Samui first night', 'Chaweng if you land late', 'Sleep near the pier you actually used.', stayLink('koh-samui'), '/photos/koh-samui.jpg'),
    ],
    faqs: [
      {
        q: 'Why is the 55-minute flight expensive?',
        a: 'USM is a private-concession airport and PG has the useful nonstop. Price it against a 7-hour van day before you call it a scam.',
      },
      {
        q: 'Can you do Phi Phi and Samui in one week?',
        a: 'You can. You will spend a day in a van or a short expensive hop. Pick one coast on a first week.',
      },
      {
        q: 'Which Samui pier from Donsak?',
        a: 'Nathon for Lomprayah. Bangrak for many Seatran tickets. Lipa Noi for Raja. The ticket is the answer.',
      },
    ],
  },
  {
    path: '/get-there/surat-thani-to-khao-sok',
    title: 'Surat Thani to Khao Sok',
    description:
      'Khao Sok is rainforest and a flooded limestone lake. From Surat Thani, van west to the village or go straight to Ratchaprapha Pier for the lake boats.',
    lede: 'Khao Sok is known for Cheow Lan Lake and jungle trails. From Surat Thani the village and the lake pier are an hour apart. Buy the transfer that matches the bed you booked.',
    schema: 'Article',
    crumbs: [
      { name: 'Get there', href: '/get-there' },
      { name: 'Surat Thani to Khao Sok', href: '/get-there/surat-thani-to-khao-sok' },
    ],
    facts: [
      { label: 'Village', value: 'About 1.5 to 2 hours west of Surat Thani town on Highway 401' },
      { label: 'Lake pier', value: 'Ratchaprapha Pier (Cheow Lan), Ban Ta Khun' },
      { label: 'Airport', value: 'URT, then a van. Do not walk out looking for the lake' },
      { label: 'Park fee', value: '300 THB foreign adult per zone, cash; lake is a second ticket' },
    ],
    chips: ['URT', 'Ratchaprapha', 'Two zones'],
    photo: '/photos/khao-sok.jpg',
    paragraphs: [
      'Khao Sok village sits by the park headquarters and the Sok River. Cheow Lan Lake, also written Chiao Lan, sits behind Ratchaprapha Dam about 60 to 65 km east of that village. They share a park name and not a pier. A van that says "Khao Sok" will dump you at the village unless the ticket says Ratchaprapha or Cheow Lan.',
      'From Surat Thani town or Phunphin station the village is a westbound Highway 401 ride, about 1.5 to 2 hours. From URT the same vans run after the bags. If you booked a floating raft house, skip the village and go to Ratchaprapha Pier. The longtail is 35 minutes to more than an hour depending on the raft.',
    ],
    sections: [
      {
        id: 'ways',
        title: 'Ways to go',
        table: {
          headers: ['Mode', 'Time', 'Seat', 'Notes'],
          rows: [
            [
              'Shared van, URT or town to the village',
              'About 1.5 to 2 hours',
              'Minivan bench',
              'Phantip and hotel desks sell this. Fine if you sleep by headquarters.',
            ],
            [
              'Shared van to Ratchaprapha Pier',
              'About 1 to 1.5 hours from town, less from some URT routings',
              'Minivan bench',
              'Your boat does not leave from Surat. The road ends at the dam pier.',
            ],
            [
              'Private car',
              'About 90 minutes to either pin if you do not wander',
              'Charter',
              'Worth it when a raft check-in is timed. Shared vans make extra stops.',
            ],
            [
              'Train to Surat Thani (Phunphin), then van',
              'Night from Krung Thep Aphiwat, then the same 401 van',
              'SRT berth, then minivan',
              'Phunphin is not the lake. Budget a morning, not a same-day longtail at 08:00.',
            ],
          ],
        },
      },
      {
        id: 'lake',
        title: 'Ratchaprapha Pier and the longtail',
        paragraphs: [
          'Pay cash at the lake booth. Foreign adults pay 300 THB, children 150 THB. Thai tickets are 40 / 20. Headquarters and the lake are separate 24-hour tickets. Add about 40 THB as a pier fee. Cards fail here. Confirm the posted fee at the booth.',
          'Longtails are arranged by the raft house, a tour desk, or the pier queue. A private two-hour boat is the walk-up product, often quoted around 2,000 to 2,200 THB for the boat, not per person. Day-trip boats pack the late morning. Dawn is why you slept on the water.',
          'Park hours at the lake side are roughly 07:00 to 17:00. Remote caves need a licensed guide. Nam Talu is not a casual add-on after a late URT landing.',
        ],
      },
    ],
    portraits: [
      { title: 'Khao Sok', href: '/khao-sok', photo: '/photos/khao-sok.jpg' },
      { title: 'Phuket to Khao Sok', href: '/get-there/phuket-to-khao-sok', photo: '/photos/phuket.jpg' },
      { title: 'Bangkok to Koh Samui', href: '/get-there/bangkok-to-koh-samui', photo: '/photos/koh-samui.jpg' },
      { title: 'Khao Lak', href: '/khao-lak', photo: '/photos/khao-lak.jpg' },
    ],
    affiliates: [
      flights('Flights to URT', 'Trip.com', 'Surat Thani airport when the lake is the point, not Samui.', flightLink('BKK', 'URT'), '/photos/khao-sok.jpg'),
      trains('Bangkok to Surat Thani', 'Trip.com', 'Phunphin station, then a van. Not a dawn-raft plan.', trainLink('Bangkok', 'Surat Thani'), '/photos/bts.jpg'),
      klook('Cheow Lan longtail and raft', 'Tours', 'Book the boat with the transfer. Walk-up decks sell out in December.', klookTours('Cheow Lan Lake'), '/photos/khao-sok.jpg'),
      stay('Village or lake search', 'Trip.com', 'Filter Khao Sok village or Cheow Lan raft, not a random Surat hotel.', hotelSearchLink('Khao Sok'), '/photos/khao-sok.jpg'),
    ],
    faqs: [
      {
        q: 'Village or raft house?',
        a: 'Raft if dawn on the limestone is the reason you came. Village if you arrive late from URT or you want headquarters trails the next morning.',
      },
      {
        q: 'Can one ticket cover headquarters and the lake?',
        a: 'No. Two zones, two 300 THB foreign tickets, plus the pier fee. Budget cash for both days if you do both.',
      },
      {
        q: 'Same day as a Samui ferry?',
        a: 'Only if you skip the lake. Donsak and Ratchaprapha are different directions from town.',
      },
    ],
  },
  {
    path: '/get-there/phuket-to-khao-sok',
    title: 'Phuket to Khao Sok',
    description:
      'Khao Sok is the jungle-and-lake stop between Phuket and Surat Thani. A van from Phuket takes about three hours. The lake pier is another hour east.',
    lede: 'Khao Sok is known for Cheow Lan Lake, not a beach. From Phuket it is an Andaman-side van, about three hours. Sleep in the village if you leave after lunch. Go straight to Ratchaprapha Pier if the raft house is booked.',
    schema: 'Article',
    crumbs: [
      { name: 'Get there', href: '/get-there' },
      { name: 'Phuket to Khao Sok', href: '/get-there/phuket-to-khao-sok' },
    ],
    facts: [
      { label: 'Village transfer', value: 'About 2.5 to 3.5 hours from Phuket Town or HKT' },
      { label: 'Lake add-on', value: 'Another hour east to Ratchaprapha Pier' },
      { label: 'Pairing', value: 'Phuket or Krabi, not Samui, unless you like a long van' },
      { label: 'Season', value: 'Lake looks best after rain; trails get slick' },
    ],
    chips: ['Highway van', 'Ratchaprapha', 'Andaman side'],
    photo: '/photos/khao-sok.jpg',
    paragraphs: [
      'From Phuket you climb off the island, run north through Phang Nga, and join the Khao Sok approach. Shared vans leave Phuket Bus Terminal 2 and hotel desks through the morning. Private cars leave when you do. Krabi is a similar inland van, often a bit shorter from Town than from Ao Nang traffic.',
      'Do not treat the lake pier as a Phuket day trip. The road, the booth, and the longtail eat the useful light. Overnight on the water or skip it.',
    ],
    sections: [
      {
        id: 'ways',
        title: 'Ways to go',
        table: {
          headers: ['Mode', 'Time', 'Seat', 'Notes'],
          rows: [
            [
              'Shared van, Phuket to the village',
              'About 2.5 to 3.5 hours',
              'Minivan bench',
              'Morning departures. Afternoon vans exist and arrive after the park trails are done.',
            ],
            [
              'Private car, HKT or west-coast hotel to Ratchaprapha',
              'About 3.5 to 4.5 hours depending on the beach you left',
              'Charter',
              'Use this when a raft boat is timed. Shared vans will not sprint for your longtail.',
            ],
            [
              'Via Khao Lak',
              'A shorter northbound hop, then inland',
              'Car or van',
              'Makes sense if you already sleep in Bang Niang. See the Khao Lak page for Similan timing.',
            ],
            [
              'Via Surat after a Gulf boat',
              'A full reset day',
              'Van',
              'You crossed a coast. Sleep in the village. Do not add a same-day Cheow Lan check-in.',
            ],
          ],
        },
      },
      {
        id: 'lake',
        title: 'If the lake is the point',
        paragraphs: [
          'Ratchaprapha Pier, also called Cheow Lan Pier, is in Ban Ta Khun, Surat Thani. From the village it is about 60 to 65 km east, roughly an hour. From Phuket you can skip the village if the raft house already sent a pickup pin.',
          'Cash for the 300 THB foreign lake ticket and the pier fee. Headquarters is a different booth on a different day. Longtails are loud, wet, and the only machine that reaches the karsts. Pack a dry bag. After 10:00, expect a boat queue.',
        ],
      },
    ],
    portraits: [
      { title: 'Khao Sok', href: '/khao-sok', photo: '/photos/khao-sok.jpg' },
      { title: 'Surat Thani to Khao Sok', href: '/get-there/surat-thani-to-khao-sok', photo: '/photos/khao-sok.jpg' },
      { title: 'Phuket', href: '/phuket', photo: '/photos/phuket.jpg' },
      { title: 'Khao Lak', href: '/khao-lak', photo: '/photos/khao-lak.jpg' },
    ],
    affiliates: [
      transfer('HKT airport car', 'Trip.com', 'Only if you land early enough to still want a village night.', transferLink('HKT'), '/photos/phuket.jpg'),
      klook('Lake boat plus transfer', 'Tours', 'Buy the Phuket pickup and the longtail as one product.', klookTours('Khao Sok from Phuket'), '/photos/khao-sok.jpg'),
      stay('Phuket night before', 'West coast', 'Sleep on Phuket if you land after 16:00. Van at 08:00.', stayLink('phuket'), '/photos/phuket.jpg'),
      stay('Khao Sok search', 'Village or raft', 'Name the pin. Village and Cheow Lan are not a shared lobby.', hotelSearchLink('Khao Sok'), '/photos/khao-sok.jpg'),
    ],
    faqs: [
      {
        q: 'Day trip from Phuket?',
        a: 'A village waterfall maybe. Cheow Lan no. You will photograph a van seat.',
      },
      {
        q: 'Phuket or Surat as the door?',
        a: 'Phuket if you already have HKT. Surat (URT) if the lake is the only south stop. Krabi sits in between.',
      },
      {
        q: 'Do you need both park tickets?',
        a: 'Only if you walk headquarters and ride the lake. Most raft stays pay the lake ticket and skip the village gate.',
      },
    ],
  },
  {
    path: '/get-there/chiang-mai-to-pai',
    title: 'Chiang Mai to Pai: 3.5-4.5 hr van on Route 1095',
    description:
      'Chiang Mai to Pai: Prempracha minivan from Arcade, about 3.5 to 4.5 hours on Route 1095. Walk-up fares about 210-250 THB ($6-7) in 2026. No scheduled Pai flights.',
    lede: 'Pai is the mountain town over Route 1095, known for 762 bends and a walking-street night. Take a Prempracha minivan from Chiang Mai Arcade. Sleep there. A same-day out-and-back is a wasted Saturday.',
    schema: 'Article',
    crumbs: [
      { name: 'Get there', href: '/get-there' },
      { name: 'Chiang Mai to Pai', href: '/get-there/chiang-mai-to-pai' },
    ],
    facts: [
      { label: 'Distance', value: 'About 131 to 135 km, 762 bends on 1095' },
      { label: 'Van', value: 'Prempracha from Arcade, about 3.5 to 4.5 hours' },
      { label: 'Airport', value: 'No scheduled Pai flights since 2017' },
      { label: 'Season', value: 'Cool November to February; haze risk March to April' },
    ],
    chips: ['Arcade', 'Route 1095', 'Minivan'],
    photo: '/photos/northern.jpg',
    paragraphs: [
      'Pai is a mountain night, not a Chiang Mai district. You leave on Route 107 to Mae Malai, then 1095 over the ridge. The local count is 762 bends. Minivans do it in about 3.5 to 4.5 hours. A scooter does it in the same time if you do not stop, and in a full day if you do. Pai Airport has had no scheduled commercial flights since 2017.',
      'Prempracha Transport holds the licensed service (route 612 toward Pang Mapha and Mae Hong Son). Vans leave Chiang Mai Arcade roughly hourly from 06:30 to 16:30, with a few minibus sets mixed in. Walk-up fares sit around 210 to 250 THB; online desks add a cut. They take a passport number. Confirm the counter letter on the ticket.',
    ],
    sections: [
      {
        id: 'ways',
        title: 'Ways to go',
        table: {
          headers: ['Mode', 'Time', 'Seat', 'Notes'],
          rows: [
            [
              'Prempracha minivan, Arcade to Pai bus station',
              'About 3.5 to 4.5 hours',
              '12 to 14-seat van. Front seats if you get queasy',
              'Arcade Terminal 2 is the usual counter; some tickets print Terminal 3. They face each other on Kaew Nawarat.',
            ],
            [
              'Hotel-pickup van (Aya and similar)',
              'Longer, because of the soi tour',
              'Van seat',
              'Useful if you refuse Arcade. Worse if you already sit near the terminal.',
            ],
            [
              'Private car',
              'About 3 hours without photo stops',
              'Charter',
              'The correct call for three people, bags, or a loop that continues to Mae Hong Son.',
            ],
            [
              'Scooter or motorbike',
              '3 to 6 hours depending on your nerve',
              'Your rental',
              'Only with a motorcycle licence and an IDP that includes category A. See scooters and road rules. Do not ride at night.',
            ],
          ],
        },
      },
      {
        id: 'terminals',
        title: 'Which Chiang Mai station',
        paragraphs: [
          'Arcade (Terminals 2 and 3) is the intercity pair. Chang Phuak (Terminal 1) is for Mae Rim, Chiang Dao, and Fang, not for Pai. Grab to "Arcade bus station" and read the terminal on the ticket. Green Bus to Chiang Rai uses Terminal 3, a different desk and a different highway.',
          'Vans arrive at the small Pai station on Chaisongkhram Road. Walking Street is about ten minutes on foot. Weekend vans fill. Book Saturday mornings.',
        ],
      },
    ],
    portraits: [
      { title: 'Pai and the loop', href: '/pai', photo: '/photos/pai.jpg' },
      { title: 'Chiang Mai to Chiang Rai', href: '/get-there/chiang-mai-to-chiang-rai', photo: '/photos/northern.jpg' },
      { title: 'Chiang Mai', href: '/chiang-mai', photo: '/photos/chiang-mai.jpg' },
      { title: 'Scooters and road rules', href: '/plan/scooters-and-road-rules', photo: '/photos/northern.jpg' },
    ],
    affiliates: [
      stay('Pai stays', 'Town or river', 'Two nights if you rode 1095. One night if a van dropped you and you leave at dawn.', stayLink('pai'), '/photos/northern.jpg'),
      stay('Chiang Mai night before', 'Old City or Nimman', 'Sleep here. Arcade is a morning Grab, not a 05:00 walk.', stayLink('chiang-mai'), '/photos/chiang-mai.jpg'),
      klook('Pai vans and tours', 'Tours', 'A day trip is a long sit. Overnight is the product.', klookTours('Pai Chiang Mai'), '/photos/northern.jpg'),
    ],
    faqs: [
      {
        q: 'Can you do Pai as a day trip?',
        a: 'You can complete the tarmac. You will not have a trip. Sleep there.',
      },
      {
        q: 'Scooter or van on a first visit?',
        a: 'Van unless you already ride mountain roads with a motorcycle licence. 1095 is paved and still a clinic for week-one rentals.',
      },
      {
        q: 'Pai or Chiang Rai?',
        a: 'Pai for the ridge road. Chiang Rai for temples and CEI. Do not do both on a first week out of Chiang Mai.',
      },
    ],
  },
  {
    path: '/get-there/chiang-mai-to-chiang-rai',
    title: 'Chiang Mai to Chiang Rai',
    description:
      'Chiang Rai is known for the White Temple, not as a second Chiang Mai. Take Green Bus from Arcade Terminal 3, about 3.5 hours on Highway 118.',
    lede: 'Chiang Rai is known for the White Temple, not as a second Chiang Mai. Take Green Bus from Arcade Terminal 3. The road is about 180 km. A flight between the two cities rarely beats the coach.',
    schema: 'Article',
    crumbs: [
      { name: 'Get there', href: '/get-there' },
      { name: 'Chiang Mai to Chiang Rai', href: '/get-there/chiang-mai-to-chiang-rai' },
    ],
    facts: [
      { label: 'Bus', value: 'Green Bus, Arcade Terminal 3 to Chiang Rai Terminal 1' },
      { label: 'Time', value: 'About 3 hours 20 minutes to 3 hours 45 minutes' },
      { label: 'Cabin', value: 'VIP 24-seat or standard 40-seat coach' },
      { label: 'Air', value: 'CEI is the Bangkok door, not the Chiang Mai shortcut' },
    ],
    chips: ['Green Bus', 'Arcade 3', 'CEI optional'],
    photo: '/photos/northern.jpg',
    paragraphs: [
      'Chiang Rai is one or two nights for the White Temple and, if you still have a day, the Mekong. It is not a second Chiang Mai. The useful vehicle is a Green Bus coach on Highway 118. Green Bus publishes a daily board from Chiang Mai (07:00 through 18:30, plus a few day-specific extras) and the reverse from Chiang Rai. Times move; confirm the day\'s board.',
      'Fair-facing inventories in late 2026 showed about 301 THB on the 40-seat coach and about 422 THB on the VIP 24-seat set. Sit on the VIP if you want a bag at your feet and a toilet stop that is not a sprint.',
    ],
    sections: [
      {
        id: 'ways',
        title: 'Ways to go',
        table: {
          headers: ['Mode', 'Time', 'Cabin or seat', 'Notes'],
          rows: [
            [
              'Green Bus VIP 24-seat',
              'About 3 hours 20 minutes',
              '2+1 recliner',
              'Arcade Terminal 3. Arrives Chiang Rai Bus Terminal 1, close enough to town for a Grab.',
            ],
            [
              'Green Bus standard 40-seat',
              'About 3 hours 45 minutes',
              '2+2 coach',
              'The cheap board. Fine before 09:00. Worse if you are tall.',
            ],
            [
              'Private car',
              'About 3 hours',
              'Charter',
              'Worth it for a White Temple drop on the way in, south of town on Highway 1.',
            ],
            [
              'CNX to CEI',
              'About 45 minutes in the air, half a day with airports',
              'Low-cost Economy when the hop exists',
              'Use it from Bangkok (BKK or DMK to CEI, about 80 to 95 minutes), not as a Chiang Mai shortcut.',
            ],
          ],
        },
      },
      {
        id: 'after',
        title: 'After Terminal 1',
        paragraphs: [
          'Sleep in Chiang Rai town. The White Temple is 13 to 15 km south. A same-day van from Chiang Mai turns the plaster into a coach stop. Be at the gate at 08:00. Foreign tickets have been 200 THB since 1 January 2026.',
          'Chang Phuak in Chiang Mai is the wrong station for this ride. Arcade Terminal 3 is the Green Bus building. Mae Sai and Chiang Saen are further Green Bus boards from the same family of desks, not a reason to skip the city night.',
        ],
      },
    ],
    portraits: [
      { title: 'Chiang Rai', href: '/chiang-rai', photo: '/photos/chiang-rai.jpg' },
      { title: 'Chiang Mai to Pai', href: '/get-there/chiang-mai-to-pai', photo: '/photos/northern.jpg' },
      { title: 'Chiang Mai', href: '/chiang-mai', photo: '/photos/chiang-mai.jpg' },
      { title: 'Burn season', href: '/plan/monsoon-and-burn-season', photo: '/photos/northern.jpg' },
    ],
    affiliates: [
      flights('Bangkok to CEI', 'Trip.com', 'When Chiang Rai is the north, not Chiang Mai.', flightLink('BKK', 'CEI'), '/photos/northern.jpg'),
      flights('DMK to CEI', 'Trip.com', 'Low-cost Bangkok to Mae Fah Luang.', flightLink('DMK', 'CEI'), '/photos/northern.jpg'),
      transfer('CEI airport car', 'Trip.com', 'Town, not a temple-side hotel, unless the flight is brutal.', transferLink('CEI'), '/photos/northern.jpg'),
      stay('Chiang Rai town', 'Trip.com', 'Night bazaar or river. Temple hotels are a coach dump.', stayLink('chiang-rai'), '/photos/northern.jpg'),
      klook('White Temple car', 'Tours', 'Better as a local car than a Chiang Mai day van.', klookTours('Chiang Rai White Temple'), '/photos/northern.jpg'),
    ],
    faqs: [
      {
        q: 'Bus or flight from Chiang Mai?',
        a: 'Bus. The hop wastes two airports on a 180 km road.',
      },
      {
        q: 'Can you see the White Temple without sleeping in Chiang Rai?',
        a: 'Yes, and you will share it with every van from the Old City. Sleep here if the temple is why you came.',
      },
      {
        q: 'Pai and Chiang Rai on the same trip?',
        a: 'Not on a first week. Pick the ridge or the temples.',
      },
    ],
  },
  {
    path: '/get-there/bangkok-to-ayutthaya',
    title: 'Bangkok to Ayutthaya',
    description:
      'Ayutthaya is the ruin day north of Bangkok. Take a train from Krung Thep Aphiwat or a slow third-class set from Hua Lamphong. About one to two hours.',
    lede: 'Ayutthaya is known for its island of temples, an easy train day from Bangkok. Fast trains leave Krung Thep Aphiwat. Slow cheap trains still leave Hua Lamphong. Do not Grab the whole way unless you like the expressway.',
    schema: 'Article',
    crumbs: [
      { name: 'Get there', href: '/get-there' },
      { name: 'Bangkok to Ayutthaya', href: '/get-there/bangkok-to-ayutthaya' },
    ],
    facts: [
      { label: 'Fast trains', value: 'Krung Thep Aphiwat, about 1 to 1.5 hours' },
      { label: 'Ordinary trains', value: 'Hua Lamphong, third class, about 1.5 to 2 hours' },
      { label: 'New commuter', value: 'SRT Bangkok Connex AC sets from Bang Sue since 1 Aug 2026' },
      { label: 'On arrival', value: 'Tuk-tuk, bicycle, or a long hot walk from the station' },
    ],
    chips: ['Bang Sue or Hua Lamphong', 'Day trip', 'UNESCO'],
    photo: '/photos/ayutthaya.jpg',
    paragraphs: [
      'Ayutthaya is the ruin day that earns a first-trip slot. The island is about 70 km north. Trains beat vans once you count the expressway. Buy a return you can actually catch. The last useful afternoon train matters more than a sixth wat.',
      'Long-distance rapid and express trains that stop at Ayutthaya now start at Krung Thep Aphiwat Central Terminal (Bang Sue). Ordinary and many commuter sets still use Hua Lamphong and can pick up at Bang Sue on the way north. Since 1 August 2026, SRT Bangkok Connex has run refurbished KIHA diesel railcars from Krung Thep Aphiwat to Ayutthaya on a commuter board, weekday-heavy in the morning, weekend-heavy later. Promotional fares at launch sat at 30 to 50 THB.',
    ],
    sections: [
      {
        id: 'ways',
        title: 'Ways to go',
        table: {
          headers: ['Mode', 'Time', 'Cabin or seat', 'Notes'],
          rows: [
            [
              'Rapid or express from Krung Thep Aphiwat',
              'About 60 to 90 minutes',
              '2nd class AC seat when the set has it; otherwise 3rd class',
              'These are Chiang Mai or Nong Khai trains that happen to stop. Do not ride past Ayutthaya asleep.',
            ],
            [
              'SRT Bangkok Connex',
              'Commuter timing, AC',
              'Reserved-style commuter seat',
              'Weekday trains 9001-9006 from about 05:15. Weekend board starts later.',
            ],
            [
              'Ordinary or commuter from Hua Lamphong',
              'About 1.5 to 2 hours',
              '3rd class fan bench. Day-of ticket, cash',
              'Trains such as 201, 209, 233, 211, 207. Slower, closer to Chinatown and Silom hotels.',
            ],
            [
              'River cruise tour',
              'A full packaged day',
              'Boat seat and a buffet',
              'You will see three wats. Fine if you admit the boat is the point.',
            ],
          ],
        },
      },
      {
        id: 'station',
        title: 'Which Bangkok station',
        paragraphs: [
          'Krung Thep Aphiwat sits on the MRT Blue Line and the SRT Red Line, north of the old core. Grab north; it is not riverside. Hua Lamphong is the MRT Blue station of the same name, useful if you already sleep in Chinatown or Silom.',
          'Ayutthaya station is on the east side of the island. Wat Chaiwatthanaram is west of the river. Budget a tuk-tuk or a bicycle, not a hopeful walk in April.',
        ],
      },
    ],
    portraits: [
      { title: 'Ayutthaya', href: '/ayutthaya', photo: '/photos/ayutthaya.jpg' },
      { title: 'Bangkok to Kanchanaburi', href: '/get-there/bangkok-to-kanchanaburi', photo: '/photos/riverside.jpg' },
      { title: 'Bangkok', href: '/bangkok', photo: '/photos/bangkok.jpg' },
      { title: 'Trains and ferries', href: '/plan/trains-and-ferries', photo: '/photos/bts.jpg' },
    ],
    affiliates: [
      trains('Bangkok to Ayutthaya', 'Trip.com', 'Search the morning board. Buy a return that still exists at 16:00.', trainLink('Bangkok', 'Ayutthaya'), '/photos/bts.jpg'),
      stay('Ayutthaya overnight', 'Only for dawn', 'Park-side guesthouse, not a highway box.', stayLink('ayutthaya'), '/photos/ayutthaya.jpg'),
      klook('Temple tickets and bikes', 'Attraction tickets', 'A bicycle is quieter than a tuk-tuk package.', klookTickets('Ayutthaya Historical Park'), '/photos/ayutthaya.jpg'),
    ],
    faqs: [
      {
        q: 'Bang Sue or Hua Lamphong?',
        a: 'Express, rapid, or Connex: Krung Thep Aphiwat. Cheap ordinary third class: Hua Lamphong is still in play. Read the train number.',
      },
      {
        q: 'Do you need to reserve?',
        a: 'On long-distance sets, yes if you want a guaranteed seat. On ordinary third class, buy at the window the same morning.',
      },
      {
        q: 'Ayutthaya and Kanchanaburi in one day?',
        a: 'No. Different stations, different directions, different days.',
      },
    ],
  },
  {
    path: '/get-there/bangkok-to-kanchanaburi',
    title: 'Bangkok to Kanchanaburi',
    description:
      'Kanchanaburi is the River Kwai and Erawan town west of Bangkok. The scenic train leaves Thonburi, not the new central station. A van is faster.',
    lede: 'Kanchanaburi is known for the River Kwai bridge and Erawan Falls. The scenic train leaves Thonburi twice a day. The new central station does not run this branch. Take a van from Sai Tai Mai if you need the waterfalls tomorrow.',
    schema: 'Article',
    crumbs: [
      { name: 'Get there', href: '/get-there' },
      { name: 'Bangkok to Kanchanaburi', href: '/get-there/bangkok-to-kanchanaburi' },
    ],
    facts: [
      { label: 'Train station', value: 'Thonburi (Bangkok Noi), MRT Bang Khun Non' },
      { label: 'Trains', value: 'Ordinary 257 at 07:45, 259 at 13:55' },
      { label: 'Class', value: 'Third class only on the daily ordinary trains' },
      { label: 'Hellfire Pass', value: 'Official site lists 09:00 to 16:00, no closure notice (checked 30 Oct)' },
      { label: 'Faster path', value: 'Van or bus from Sai Tai Mai, about 2 to 2.5 hours' },
    ],
    chips: ['Thonburi', 'Third class', 'Two nights'],
    photo: '/photos/riverside.jpg',
    paragraphs: [
      'Kanchanaburi is a river town, not a ruin loop and not an island. Give it two nights if you want the bridge story and Erawan. The atmospheric arrival is the ordinary train from Thonburi station, formerly Bangkok Noi. The practical arrival is a minivan from the Southern Bus Terminal (Sai Tai Mai).',
      'Thonburi is about a 750 m walk from MRT Bang Khun Non on the Blue Line. The trains also stop at Jaran Sanitwong, beside that MRT, which is easier with a suitcase. They have not moved to Krung Thep Aphiwat. Weekend tourist extras sometimes use Hua Lamphong. Read the number.',
    ],
    sections: [
      {
        id: 'ways',
        title: 'Ways to go',
        table: {
          headers: ['Mode', 'Time', 'Cabin or seat', 'Notes'],
          rows: [
            [
              'Ordinary 257 from Thonburi',
              'About 2 hours 45 minutes',
              '3rd class fan bench. Day-of ticket',
              'About 07:45 to Kanchanaburi about 10:30, River Kwai Bridge about 10:35. Local boards drift by a few minutes.',
            ],
            [
              'Ordinary 259 from Thonburi',
              'About 2.5 hours',
              '3rd class fan bench',
              'About 13:55, arriving late afternoon. Hot. Fine if the museum is tomorrow.',
            ],
            [
              'Minivan or bus from Sai Tai Mai',
              'About 2 to 2.5 hours',
              'Van seat, about 110 THB on many desks',
              'The first-trip move when Erawan is the next morning. Southern Bus Terminal, not Mo Chit.',
            ],
            [
              'Private car',
              'About 2 hours without Friday traffic',
              'Charter',
              'Worth it for three people or a same-day Hellfire Pass plan, which is not on the train.',
            ],
          ],
        },
      },
      {
        id: 'train-tickets',
        title: 'Train tickets',
        bullets: [
          '**Two trains a day:** 257 leaves Thonburi at 07:45, arriving about 10:20 to 10:30; 259 leaves at 13:55, arriving about 16:20',
          '**Third class only:** fan carriages, open windows, no reserved seats',
          '**100 THB flat:** the foreigner fare to any station on the line; Thai citizens pay less',
          '**No online sale:** buy at the Thonburi ticket window on the day, 30 to 60 minutes early',
        ],
      },
      {
        id: 'line',
        title: 'Nam Tok is not Hellfire Pass',
        paragraphs: [],
        bullets: [
          '**Past the bridge:** the passenger line continues to Nam Tok. Floods have shut the Tha Kilen to Nam Tok stretch before. Call SRT 1690 before you treat the viaduct as a must.',
          '**Tickets:** foreign tourist fares apply on these ordinary sets, sold on the day. The train cannot sell out the way a sleeper can.',
          '**Hellfire Pass by road:** Konyu Cutting is about 80 km northwest past Nam Tok. It is not a station. Arrange the car in town.',
          '**Hellfire Pass status:** closed on 27 September 2026 after floods. On 30 October 2026 its official site listed normal hours of 09:00 to 16:00 and no closure notice. Call +66 34 919 605 before you go.',
          '**Erawan is another road:** 65 to 70 km on local bus 8170. Ask about the last bus before you walk to tier 7.',
        ],
      },
    ],
    portraits: [
      { title: 'Kanchanaburi', href: '/kanchanaburi', photo: '/photos/kanchanaburi.jpg' },
      { title: 'Bangkok to Ayutthaya', href: '/get-there/bangkok-to-ayutthaya', photo: '/photos/ayutthaya.jpg' },
      { title: 'Hua Hin', href: '/hua-hin', photo: '/photos/hua-hin.jpg' },
      { title: 'Trains and ferries', href: '/plan/trains-and-ferries', photo: '/photos/bts.jpg' },
    ],
    affiliates: [
      stay('Town or river', 'Trip.com', 'Two nights if Erawan is on the list.', stayLink('kanchanaburi'), '/photos/riverside.jpg'),
      klook('Erawan and Hellfire Pass', 'Tours', 'A car for both hinterland sites beats a missed 8170.', klookTours('Erawan National Park'), '/photos/khao-sok.jpg'),
    ],
    faqs: [
      {
        q: 'Which Bangkok station?',
        a: 'Thonburi for daily ordinary trains 257 and 259. Krung Thep Aphiwat does not serve this branch. Hua Lamphong appears on some weekend tourist extras only.',
      },
      {
        q: 'Train or van on a first trip?',
        a: 'Van if Erawan is tomorrow. Train if the rice fields are the morning and the falls can wait a day.',
      },
      {
        q: 'Can you do this as a Bangkok day trip with Erawan?',
        a: 'You can see the bridge. You will short-change the seven tiers. Stay two nights.',
      },
    ],
  },
  {
    path: '/plan/esim-and-sim-cards',
    title: 'Thailand eSIM and SIM Cards: AIS vs True-dtac 2026',
    description:
      'Thailand eSIM and SIM 2026: AIS for islands and hills, True-dtac for city 5G. Tourist packs 8 days 499 THB, 15 days 699, 30 days 1,199. Buy before you fly or after immigration.',
    lede: 'Thailand is easy to get online. AIS covers islands and hills better. True-dtac is fine in cities. Install a tourist eSIM before you fly if the phone allows it. Otherwise buy a SIM after immigration and register it to your passport.',
    schema: 'Article',
    crumbs: [
      { name: 'Plan', href: '/plan' },
      { name: 'eSIM and SIM cards', href: '/plan/esim-and-sim-cards' },
    ],
    facts: [
      { label: 'Networks', value: 'AIS, plus True-dtac as one company with two brands' },
      { label: 'Islands and hills', value: 'AIS coverage is the safer single choice' },
      { label: 'Registration', value: 'NBTC rules: passport, max 3 SIMs per person per brand' },
      { label: 'Airport desks', value: 'BKK arrivals, DMK between T1 and T2, HKT, USM' },
    ],
    chips: ['AIS', 'True-dtac', 'Passport'],
    photo: '/photos/bts.jpg',
    paragraphs: [
      'Thailand has two networks that matter for a first trip. AIS is the wider rural and island net. True and dtac merged into True Corporation; tourist plans now sit under a shared True-dtac shop even when the sticker still says Happy Tourist. National Telecom is not a tourist counter.',
      'Keep the home SIM in a second tray or eSIM slot if you need bank codes. A Thai number helps Grab, hotel desks, and boat operators. A data-only travel eSIM is enough for maps and not enough for some Thai OTP messages.',
    ],
    sections: [
      {
        id: 'plans',
        title: 'What the tourist counters actually sell',
        table: {
          headers: ['Brand', 'Useful tier', 'What you get', 'Who it fits'],
          rows: [
            [
              'AIS Lucky / tourist eSIM',
              '8 days 499 THB, 15 days 699, 30 days 1,199, 60 days 1,599',
              'Unlimited data at max available speed on the tourist tiers, plus in-net calls on many packs',
              'Koh Tao, Lanta, Lipe, Pai, Cheow Lan roads',
            ],
            [
              'True-dtac Tourist Infinite',
              '8 / 15 / 30 days at the same 499 / 699 / 1,199 headline',
              'Unlimited 5G/4G at max available speed, local calls with a 15-minute cap per call on some packs',
              'Bangkok, Chiang Mai, Phuket town, if you never leave the corridor',
            ],
            [
              'True-dtac cheaper tourist',
              '10-day data-only or older Happy packs',
              'Data, inbound calls. Outbound voice can be off on data-only',
              'A week in malls. Read the card before you leave the desk.',
            ],
            [
              'Global travel eSIM (Airalo and similar)',
              'Priced in your home currency',
              'Data only, no Thai number',
              'Fine for maps. Weak for boat operators who want a callback.',
            ],
          ],
        },
      },
      {
        id: 'where',
        title: 'Where to buy',
        paragraphs: [
          'Physical SIMs: Suvarnabhumi arrivals (dtac has listed gate 7 on the second floor of arrivals), Don Mueang between terminals 1 and 2, Phuket terminal 2, Samui near gates 6 and 7 on departures. Hours are not a promise. 7-Eleven tourist packs still want the passport at the till.',
          'eSIM: AIS and True both sell the same tourist tiers as eSIM. Registration still happens, in the app or at a shop. The queue you skip is the airport laminate desk, not the identity rule.',
          'Ignore blogs that still say airport SIMs are always double the city price. The official 8 / 15 / 30 day Infinite ladders match in town. What you overpay for is a confused reseller and a pack you did not read.',
        ],
      },
    ],
    portraits: [
      { title: 'Grab and BTS', href: '/plan/grab-and-bts', photo: '/photos/bts.jpg' },
      { title: 'Money and PromptPay', href: '/plan/money-atms-and-promptpay', photo: '/photos/bangkok.jpg' },
      { title: 'Domestic flights', href: '/plan/domestic-flights-and-baggage', photo: '/photos/bts.jpg' },
      { title: 'Visas and TDAC', href: '/plan/visas-and-tdac', photo: '/photos/bangkok.jpg' },
    ],
    affiliates: [
      stay('First two nights', 'Trip.com', 'Book the stay before you argue with a SIM queue.', stayLink('bangkok'), '/photos/bangkok.jpg'),
      transfer('BKK airport car', 'Trip.com', 'A car with wifi is not a SIM strategy. Buy data anyway.', transferLink('BKK'), '/photos/bangkok.jpg'),
    ],
    faqs: [
      {
        q: 'AIS or True-dtac?',
        a: 'AIS if any island, loop road, or national park is on the trip. True-dtac if you will live on BTS and a mall 5G cell.',
      },
      {
        q: 'Do you need a Thai number?',
        a: 'Yes if boats, hotels, or Grab OTP will call you. No if you only need maps and you already have WhatsApp on wifi.',
      },
      {
        q: 'Can you register more than one SIM?',
        a: 'NBTC caps tourist SIMs at three per person per brand. Do not collect drawers of dead tourist packs.',
      },
    ],
  },
  {
    path: '/plan/money-atms-and-promptpay',
    title: 'Thailand Money Guide: ATM fees, cash, PromptPay 2026',
    description:
      'Thailand ATM fees 2026: often 250 THB Visa or 350 THB Mastercard at big banks. Decline DCC. PromptPay needs a Thai bank account. Parks still want notes.',
    lede: 'Thailand is a cash-and-card country, not a foreign-phone QR country. Withdraw baht in large, rare hits at a bank ATM. Decline the machine converting to your home currency. PromptPay is for Thai bank accounts.',
    schema: 'Article',
    crumbs: [
      { name: 'Plan', href: '/plan' },
      { name: 'Money, ATMs, and PromptPay', href: '/plan/money-atms-and-promptpay' },
    ],
    facts: [
      { label: 'ATM fee', value: 'Often 250 THB Visa, 350 THB Mastercard at big banks in 2026' },
      { label: 'AEON tip', value: 'Dead. AEON wound down Thai ATMs in 2024' },
      { label: 'PromptPay', value: 'Needs a Thai bank account, or a listed cross-border app' },
      { label: 'Cash still', value: 'DNP parks, longtails, ordinary trains, street stalls' },
    ],
    chips: ['THB cash', 'Decline DCC', 'Parks take cash'],
    photo: '/photos/bangkok.jpg',
    paragraphs: [
      'Use cash plus card, not foreign-phone PromptPay. Cards work in malls, hotels, and Grab. Cash still runs national parks, many longtails, ordinary SRT windows, and the noodle stall that does not own a reader. Super-Rich and a bank booth beat an airport counter for notes. ATMs beat both if your home card refunds fees.',
      'Thai ATMs charge a flat operator fee on foreign cards, on top of whatever your bank adds. Krungsri\'s schedule effective 2026 lists 250 THB for a foreign Visa and 350 THB for a foreign Mastercard. Kasikorn and SCB have published the same split. The screen shows the number before you confirm. Go by the fee shown on the ATM screen, not the 220 THB figure in older blog posts.',
    ],
    sections: [
      {
        id: 'atm',
        title: 'How to take cash out',
        table: {
          headers: ['Move', 'Why', 'Watch for'],
          rows: [
            [
              'Use a bank ATM (Bangkok Bank, Kasikorn, SCB, Krungsri, Krungthai)',
              'Machines in 7-Eleven can fail or skim more often',
              'Daily limits often 20,000 to 30,000 THB. The fee is flat, so hit the ceiling.',
            ],
            [
              'Choose Thai baht, refuse the ATM conversion',
              'Dynamic currency conversion is the quiet extra cut',
              'The "convenient" USD or EUR total is the trap.',
            ],
            [
              'Ignore AEON advice',
              'That 150 THB network closed in February and March 2024',
              'Old island blogs still recommend it.',
            ],
            [
              'Test the card at home',
              'Some issuers block the first Thai authorisation',
              'A taxi rank is a bad place to open an authenticator.',
            ],
          ],
        },
      },
      {
        id: 'promptpay',
        title: 'PromptPay and QR',
        paragraphs: [
          'PromptPay is the Bank of Thailand system that links a Thai ID or mobile number to a Thai bank account. The QR on the stall is that system. Wise and Revolut cards do not become PromptPay because you landed. Some ASEAN and Greater China apps can scan Thai QR under cross-border schemes. If your bank is in Europe, the US, or Australia, assume they cannot.',
          'Tourist prepaid wallets exist. For a two-week trip, one large ATM withdrawal and a card for hotels is less theatre. Hotels and Trip.com stays take cards. Cheow Lan, Erawan, and Fine Arts booths want notes.',
        ],
      },
    ],
    portraits: [
      { title: 'eSIM and SIMs', href: '/plan/esim-and-sim-cards', photo: '/photos/bts.jpg' },
      { title: 'Grab and BTS', href: '/plan/grab-and-bts', photo: '/photos/bts.jpg' },
      { title: 'Visas and TDAC', href: '/plan/visas-and-tdac', photo: '/photos/bangkok.jpg' },
      { title: 'Songkran and holidays', href: '/plan/songkran-and-public-holidays', photo: '/photos/bangkok.jpg' },
    ],
    affiliates: [
      stay('Card-friendly first nights', 'Trip.com', 'Pay the hotel on a card. Keep baht for the booths.', stayLink('bangkok'), '/photos/bangkok.jpg'),
      klook('Tickets you can prepay', 'Klook', 'Park and boat tickets paid in the app mean fewer 1,000 THB notes in a wet pocket.', klookTickets('Thailand attraction'), '/photos/ayutthaya.jpg'),
    ],
    faqs: [
      {
        q: 'How much cash on day one?',
        a: 'Enough for two park tickets, a longtail, and dinner that refuses a card. For most people that is 3,000 to 5,000 THB after the first ATM hit, not a mattress stash.',
      },
      {
        q: 'Does Wise avoid the Thai ATM fee?',
        a: 'No. The Thai operator fee still prints on the screen. Wise also publishes region-specific ATM rules. Read your own app. Some Wise cards cannot withdraw at Thai ATMs at all.',
      },
      {
        q: 'Can you live on PromptPay for two weeks?',
        a: 'Not from a typical US or EU bank app. Carry a card and cash.',
      },
    ],
  },
  {
    path: '/plan/krabi-and-koh-phi-phi-weather',
    title: 'Krabi and Koh Phi Phi weather by month',
    description:
      'Krabi and Koh Phi Phi weather by month: Krabi town rain, the Andaman monsoon, and which Phi Phi, Maya Bay, Hong, and 4 Islands boats cancel.',
    lede: 'Krabi and Koh Phi Phi are known for an Andaman dry window from November to April if you want a boat that runs. February is the driest month at the Krabi town station, and October is the wettest.',
    schema: 'Article',
    crumbs: [
      { name: 'Plan', href: '/plan' },
      { name: 'Weather by month', href: '/plan/krabi-and-koh-phi-phi-weather' },
    ],
    facts: [
      { label: 'Driest month', value: 'February, 35.9 mm at Krabi town' },
      { label: 'Wettest month', value: 'October, 292.9 mm at Krabi town' },
      { label: 'Monsoon', value: 'Southwest, about mid-May to mid-October' },
      { label: 'Maya Bay 2026', value: 'Closed 1 Aug to 30 Sep' },
    ],
    chips: ['Krabi gauge', 'Nov to Apr window', 'Boats cancel May to Oct'],
    photo: '/photos/zz-wx-phi-phi-view.jpg',
    paragraphs: [
      'The rain table is the Thai Meteorological Department station at Krabi town, index 48563, for 1994 to 2020. Koh Phi Phi has no station in that book. TAT places the islands 42 km from Muang District, so the gauge is a rain guide, not a wave forecast.',
      'The southwest monsoon covers Thailand from about mid-May to mid-October, and the dates shift by year. In 2026 the rainy season began on 15 May. The northeast monsoon follows from about mid-October to mid-February. Sleep in [Ao Nang](/krabi/ao-nang) or [Railay](/krabi/railay), and take [Phi Phi and Maya Bay](/attractions/phi-phi-islands-and-maya-bay) only on a day the pier is running. The Phuket hop is [Phuket to Krabi and Phi Phi](/get-there/phuket-to-krabi-phi-phi).',
    ],
    sections: [
      {
        id: 'months',
        title: 'Month by month',
        paragraphs: [
          'A rain day here is 0.1 mm or more, so a short shower counts. Mean maximum is the average daily high, in C. Prevailing wind at this town station is northeast from November to February, east in March, northeast in April, southwest in May, and west from June to October. That is not the open-sea chop that cancels a longtail.',
        ],
        table: {
          headers: ['Month', 'Mean max C', 'Rain mm', 'Rain days', 'Boat note'],
          rows: [
            ['January', '32.6', '96.8', '7.7', 'Boats usually run. New Year rooms go first.'],
            ['February', '34.1', '35.9', '4.3', 'Driest month on this gauge.'],
            ['March', '34.7', '108.4', '8.3', 'Hot. Still before the monsoon.'],
            ['April', '34.3', '142.2', '12.7', 'Hot. TAT calls February to April the driest Phi Phi months.'],
            ['May', '33.0', '210.1', '17.5', 'Wind turns southwest. Boats start to cancel.'],
            ['June', '31.9', '224.8', '17.5', 'West wind. Treat island days as optional.'],
            ['July', '31.6', '221.5', '17.6', 'Same sea. Ao Nang is the road backup.'],
            ['August', '31.5', '273.0', '18.2', 'Maya Bay closed in 2026. Swell risk stays.'],
            ['September', '31.3', '286.2', '19.2', 'Maya Bay closed through 30 September 2026.'],
            ['October', '31.4', '292.9', '20.6', 'Wettest month. Maya reopened 1 October 2026.'],
            ['November', '31.4', '198.6', '17.5', 'TAT high season starts. The gauge is still wet.'],
            ['December', '31.5', '90.3', '11.1', 'Book Christmas and New Year ahead.'],
          ],
        },
      },
      {
        id: 'boats',
        title: 'Boats that cancel',
        paragraphs: [
          'Phi Phi, Maya Bay, Hong Islands, and the 4 Islands trip all use the Andaman. They cancel when the sea is rough, most often from May to October. A calm morning can still run. Do not prepay a boat you cannot move.',
        ],
        bullets: [
          '**Phi Phi:** A speedboat from Klong Jilad is about 45 to 60 minutes. The park fee is 400 THB and is often extra. [Koh Phi Phi](/koh-phi-phi) has no airport.',
          '**Maya Bay:** Same sea, plus a park closure. In 2026 Maya Bay, Loh Samah, and Lo Ko were closed 1 August to 30 September. The bay reopened on 1 October 2026. Swimming stays banned, and boats use the Loh Samah side when the bay is open. The next closure is a new notice. Rules sit on [Maya Bay](/koh-phi-phi/maya-bay).',
          '**Hong Islands:** Krabi\'s Ko Hong, the lagoon near Railay. It is not Hong Island in Phang Nga Bay. The longtail cancels with the same swell. See [Krabi day trips](/krabi/day-trips).',
          '**4 Islands:** The usual Ao Nang longtail stops at Koh Poda, Chicken Island (Ko Kai), Ko Tup, and Phra Nang. There is no August park closure like Maya Bay. The sea is what stops it.',
          '**Railay:** The Ao Nang longtail is short, and it still stops when the beach is unsafe. [Railay](/krabi/railay) has no road.',
        ],
      },
      {
        id: 'best',
        title: 'Best months for',
        bullets: [
          '**Boats:** February, then December and January. March still works if you can take a mean maximum of 34.7 C.',
          '**A first trip:** December to February. TAT names November to April for Phi Phi, and November is still wet on the gauge.',
          '**Maya Bay open, with a better sea:** December to March. October is open and it is also the wettest month.',
          '**Lower room rates:** TAT says the low season discounts rooms, and Christmas and New Year should be booked ahead. The trade, about May to October, is a cancelled boat.',
          '**A rain day on land:** Sleep in Ao Nang. [Tiger Cave](/krabi/day-trips) does not need a sea. If the whole week is wet, use [when to go](/plan/when-to-go) and the [monsoon notes](/plan/monsoon-and-burn-season).',
        ],
      },
    ],
    portraits: [
      { title: 'Ao Nang', href: '/krabi/ao-nang', photo: '/photos/zz-wx-ao-nang-boats.jpg' },
      { title: 'Railay', href: '/krabi/railay', photo: '/photos/zz-wx-railay-east.jpg' },
      { title: 'Phi Phi and Maya Bay', href: '/attractions/phi-phi-islands-and-maya-bay', photo: '/photos/zz-wx-phi-phi-le.jpg' },
      { title: 'Phuket to Krabi', href: '/get-there/phuket-to-krabi-phi-phi', photo: '/photos/zz-wx-hong.jpg' },
    ],
    affiliates: [
      stay(
        'Ao Nang or Railay',
        'Dry months',
        'Lock the room before you lock a boat. Ao Nang keeps a road when the longtail stops.',
        stayAreaLink('ao-nang'),
        '/photos/zz-wx-poda.jpg',
      ),
      klook(
        'Phi Phi and Hong boats',
        'Island days',
        'Read the cancel line and whether the Maya Bay park fee is included.',
        klookIslandHopping('Phi Phi Maya Bay'),
        '/photos/zz-wx-tonsai.jpg',
      ),
    ],
    faqs: [
      {
        q: 'What is the best month for Krabi and Koh Phi Phi?',
        a: 'February is the driest month at the Krabi town station: 35.9 mm and 4.3 rain days in the 1994 to 2020 record. December and January are the next boat months. TAT still calls November to April the useful window for Koh Phi Phi.',
      },
      {
        q: 'Will Phi Phi, Maya Bay, Hong Islands, or the 4 Islands cancel in the monsoon?',
        a: 'Yes when the Andaman is rough, most often from May to October. In 2026 Maya Bay, Loh Samah, and Lo Ko were also closed from 1 August to 30 September. Swimming at Maya Bay stays banned. A single calm day can still run. Do not prepay a boat you cannot move.',
      },
      {
        q: 'Is November a dry month in Krabi?',
        a: 'Not on the Krabi town gauge. November averages 198.6 mm and 17.5 rain days. TAT treats November as the start of the Andaman high season, and the town wind turns northeast. Book Christmas and New Year ahead. Treat the sea as improved, not dry.',
      },
    ],
  },
  {
    path: '/plan/monsoon-and-burn-season',
    title: 'Monsoon and burn season',
    description:
      'Thailand has two beach seasons and a smoky north. Andaman is easier November to April. The Lower Gulf is easier January to September. Chiang Mai haze peaks in March and April.',
    lede: 'Thailand is a two-calendar country plus a smoky north, not one winter. Phuket and Krabi are easier November to April. Samui and Phangan are easier January to September. Check Chiang Mai air before you book March.',
    schema: 'Article',
    crumbs: [
      { name: 'Plan', href: '/plan' },
      { name: 'Monsoon and burn season', href: '/plan/monsoon-and-burn-season' },
    ],
    facts: [
      { label: 'Andaman', value: 'Easier November to April; Similan park 15 Oct to 15 May' },
      { label: 'Lower Gulf', value: 'Easier January to September' },
      { label: 'Trat islands', value: 'November to February, a different gulf' },
      { label: 'North haze', value: 'Worst March to April; check air4thai.pcd.go.th' },
    ],
    chips: ['Two coasts', 'Air4Thai', 'Do not stack seas'],
    photo: '/photos/phuket.jpg',
    paragraphs: [
      'The southwest monsoon hits the Andaman first. Phuket, Krabi, Lanta, Lipe, and Khao Lak are the November to April trip. The Lower Gulf (Samui, Phangan, Tao) is the January to September trip. October is the messy overlap. Do not stack both seas on a first week. Bangkok to either coast is about 70 to 85 minutes by air.',
      'The north has a different problem. Crop and forest smoke sits in the Chiang Mai and Chiang Rai valleys at the end of the dry season. Station averages for 2023 to 2026 put Chiang Mai\'s nastiest month in April. May rain usually clears it. Bangkok heat is year-round and is not this page.',
    ],
    sections: [
      {
        id: 'coasts',
        title: 'Coast calendar',
        table: {
          headers: ['Place', 'Go', 'Think twice', 'Why'],
          rows: [
            [
              'Phuket, Krabi, Lanta, Lipe, Khao Lak',
              'November to April',
              'May to October',
              'Andaman swell. Passenger boats fail. Similan National Park is shut 16 May to 14 October.',
            ],
            [
              'Samui, Phangan, Tao',
              'January to September',
              'October to December',
              'Lower Gulf wind. Tao cancels first. Full Moon still runs in the wet; the boat may not.',
            ],
            [
              'Koh Chang and Koh Kood',
              'November to February',
              'May to October',
              'Eastern Gulf. Not the Samui calendar. Do not copy a Lower Gulf blog onto Trat.',
            ],
            [
              'Hua Hin',
              'Most months; best November to April',
              'September and October',
              'Upper Gulf mainland. Usable in July when Phuket is a coin toss.',
            ],
            [
              'Khao Sok / Cheow Lan',
              'After rain for a full lake, November to April for easier roads',
              'A same-day Phuket dash in a downpour',
              'Inland Andaman side. Trails slick. Lake tickets still cash.',
            ],
          ],
        },
      },
      {
        id: 'haze',
        title: 'Burn season in the north',
        paragraphs: [
          'Chiang Mai\'s 2026 open-burning ban ran 1 January to 31 May. That is a provincial order, not a promise of clean air. The months that photograph grey are March and April. Mae Hong Son and Chiang Rai can read worse than the city. 2025 was a mild haze year. 2026 was not as kind. Do not plan a viewpoint week on a 2025 memory.',
          'Check the Pollution Control Department live map at air4thai.pcd.go.th the week you fly, not a Facebook group. An FFP2 or N95 filters PM2.5. A cloth mask does not. If anyone in the group has asthma, pick the south in March or wait for May.',
        ],
      },
    ],
    portraits: [
      { title: 'When to go', href: '/plan/when-to-go', photo: '/photos/phuket.jpg' },
      { title: 'Songkran and holidays', href: '/plan/songkran-and-public-holidays', photo: '/photos/bangkok.jpg' },
      { title: 'Chiang Mai to Pai', href: '/get-there/chiang-mai-to-pai', photo: '/photos/northern.jpg' },
      { title: 'Phuket to Koh Samui', href: '/get-there/phuket-to-koh-samui', photo: '/photos/koh-samui.jpg' },
    ],
    affiliates: [
      stay('Andaman stays', 'Nov to Apr', 'Phuket or Krabi when the west coast is the trip.', stayLink('phuket'), '/photos/phuket.jpg'),
      stay('Gulf stays', 'Jan to Sep', 'Samui or Phangan when the Andaman is up.', stayLink('koh-samui'), '/photos/koh-samui.jpg'),
      stay('North stays', 'Nov to Feb', 'Chiang Mai in haze months is a mall week. Book it on purpose.', stayLink('chiang-mai'), '/photos/chiang-mai.jpg'),
    ],
    faqs: [
      {
        q: 'Is there one best month?',
        a: 'December to February if you want Bangkok plus the Andaman. July if you want Samui and can take Bangkok heat. March is a north gamble.',
      },
      {
        q: 'Can you visit Phuket in August?',
        a: 'Yes. Some days are beautiful. Boat days cancel. Prefer Samui that month unless a resort is the whole point.',
      },
      {
        q: 'Where do you check the air?',
        a: 'air4thai.pcd.go.th, station by station. IQAir is a mirror, not the official desk.',
      },
    ],
  },
  {
    path: '/plan/domestic-flights-and-baggage',
    title: 'Domestic flights and baggage',
    description:
      'Domestic flights are cheap until the bag fee. Low-cost airlines allow 7 kg in the cabin for both bags together. Bangkok has two airports. Samui Airport costs more.',
    lede: 'Domestic flights are a cheap hop until the bag fee. Buy the bag with the ticket. A 7 kg cabin limit is both bags together. Suvarnabhumi and Don Mueang are different airports. Use the airport you already landed at.',
    schema: 'Article',
    crumbs: [
      { name: 'Plan', href: '/plan' },
      { name: 'Domestic flights and baggage', href: '/plan/domestic-flights-and-baggage' },
    ],
    facts: [
      { label: 'Low-cost cabin', value: '7 kg combined on AirAsia, Nok, Lion, Vietjet' },
      { label: 'Full service', value: 'PG about 20 kg checked; TG 23 kg economy typical' },
      { label: 'Bangkok airports', value: 'DMK for most LCCs; BKK for TG, PG, Vietjet' },
      { label: 'USM', value: 'Private-concession airport. Fares run high. PG is the useful door' },
    ],
    chips: ['7 kg', 'BKK vs DMK', 'Buy bags now'],
    photo: '/photos/bts.jpg',
    paragraphs: [
      'Domestic Thailand is two airports in Bangkok and a pile of short hops. Thai AirAsia (FD), Nok Air (DD), and Thai Lion Air (SL) live at Don Mueang. Thai Airways (TG) and Bangkok Airways (PG) live at Suvarnabhumi. Thai Vietjet (VZ) is the Suvarnabhumi low-cost. A connection that says BKK to DMK is a city transfer, not a walk.',
      'The fare you clicked is often a seat plus 7 kg. Nok Lite and Vietjet Eco include no checked bag. Airport counters sell the same kilos for more. Excess at the belt is worse again.',
    ],
    sections: [
      {
        id: 'bags',
        title: 'What each cabin actually includes',
        table: {
          headers: ['Airline', 'Bangkok airport', 'Cabin bag', 'Checked bag in the fare'],
          rows: [
            ['Thai AirAsia (FD)', 'Don Mueang', '7 kg combined, two pieces', 'None on the cheap fare. Buy 15 to 30 kg with the ticket'],
            ['Nok Air (DD)', 'Don Mueang', '7 kg combined, two pieces', 'Lite 0 kg; X-Tra 15 kg; MAX 25 kg'],
            ['Thai Lion Air (SL)', 'Don Mueang', '7 kg, watch the piece rules', 'None on the cheap fare'],
            ['Thai Vietjet (VZ)', 'Suvarnabhumi', '7 kg combined; SkyBoss 10 kg', 'Eco 0 kg; Deluxe often 20 kg; SkyBoss 30 kg'],
            ['Bangkok Airways (PG)', 'Suvarnabhumi, plus USM and HKT', '7 kg per piece; tighter on ATR72', 'About 20 kg on standard fares. Economy on many short hops, Blue Ribbon on Airbus sets'],
            ['Thai Airways (TG)', 'Suvarnabhumi', '7 kg per piece typical', 'About 23 kg economy'],
          ],
        },
      },
      {
        id: 'airports',
        title: 'Airports that change the plan',
        paragraphs: [
          'USM (Samui) is a private-concession field. Bangkok Airways is the useful operator. Fares look high because they are. Price the door-to-bay day against a Surat or Donsak ferry before you decide it is a scam. HKT-USM is a PG Economy hop of about 55 minutes.',
          'Krabi, Phuket, Chiang Mai, and Chiang Rai take a mix of low-cost and full-service flights. Chumphon and Surat Thani are the Gulf-island mainland doors. Hua Hin Airport is not a Bangkok substitute. Trat Airport is for Chang and Kood, not for Samui.',
          'Nok\'s own baggage page still sells extra kilos cheaper with the ticket than after purchase (15 kg domestic 600 THB with the ticket, 800 THB later, in the table we checked). Vietjet\'s domestic 15 kg add-on sat near 355 THB. Numbers move. Buy before you pack rocks.',
        ],
      },
    ],
    portraits: [
      { title: 'Bangkok to Krabi', href: '/get-there/bangkok-to-krabi', photo: '/photos/krabi.jpg' },
      { title: 'Bangkok to Koh Samui', href: '/get-there/bangkok-to-koh-samui', photo: '/photos/koh-samui.jpg' },
      { title: 'Phuket to Koh Samui', href: '/get-there/phuket-to-koh-samui', photo: '/photos/phuket.jpg' },
      { title: 'Grab and BTS', href: '/plan/grab-and-bts', photo: '/photos/bts.jpg' },
    ],
    affiliates: [
      flights('BKK to USM', 'Trip.com', 'When Samui is the island and you will pay for the concession field.', flightLink('BKK', 'USM'), '/photos/koh-samui.jpg'),
      flights('DMK to HKT', 'Trip.com', 'Don Mueang to Phuket on the low-cost side.', flightLink('DMK', 'HKT'), '/photos/phuket.jpg'),
      flights('BKK to CNX', 'Trip.com', 'Match the Bangkok airport to the airline, then book the bag.', flightLink('BKK', 'CNX'), '/photos/chiang-mai.jpg'),
      transfer('BKK airport car', 'Trip.com', 'If the next hop is DMK, a booked car beats a hopeful BTS with 23 kg.', transferLink('BKK'), '/photos/bangkok.jpg'),
    ],
    faqs: [
      {
        q: 'Can you connect BKK and DMK in two hours?',
        a: 'On paper. In rain, no. Build three hours plus immigration if you just landed international. Better: do not.',
      },
      {
        q: 'Does Bangkok Airways include a bag to Samui?',
        a: 'Usually about 20 kg checked on a standard PG fare. Confirm the fare family. The ATR cabin is smaller than an A320.',
      },
      {
        q: 'Is 7 kg each bag or both?',
        a: 'On the LCCs it is both, combined. The laptop and the water bottle count.',
      },
    ],
  },
  {
    path: '/plan/scooters-and-road-rules',
    title: 'Scooters and road rules',
    description:
      'Most visitor injuries start on a rented scooter. A car licence does not cover one. You need a motorcycle licence and an International Driving Permit that lists motorcycles.',
    lede: 'Scooters are how many visitors get hurt. A car licence does not cover a scooter, even a small automatic. You need a motorcycle licence and an International Driving Permit that lists motorcycles. If you cannot show both, take the van.',
    schema: 'Article',
    crumbs: [
      { name: 'Plan', href: '/plan' },
      { name: 'Scooters and road rules', href: '/plan/scooters-and-road-rules' },
    ],
    facts: [
      { label: 'Legal ride', value: 'Home motorcycle licence plus IDP category A, or a Thai motorcycle licence' },
      { label: 'Car IDP', value: 'Does not cover any scooter' },
      { label: 'Left side', value: 'Thailand drives on the left' },
      { label: '1095', value: 'Pai road is a clinic for week-one rentals' },
    ],
    chips: ['IDP A', 'Helmet', 'Left side'],
    photo: '/photos/northern.jpg',
    paragraphs: [
      'Thai law does not split scooters out of motorcycles. A 110 cc Honda Click and a 400 cc bike both need a motorcycle endorsement. A 2026 scooter rental is often 200 to 350 THB a day plus petrol. The tourist path is your full home motorcycle licence carried with an International Driving Permit that lists category A (or the 1949 motorcycle class). Thailand accepts 1949 and, since May 2021, 1968 convention IDPs. The IDP is a translation. It cannot add a class you do not hold.',
      'A UK CBT is training, not a full licence. An ASEAN motorcycle licence works without an IDP. A Thai car licence does not cover a scooter either. Police checkpoints on Phuket, Samui, and 1095 ask. Insurers ask after the crash. The shop that rented you a bike with a passport photocopy will not write the claim.',
    ],
    sections: [
      {
        id: 'rules',
        title: 'The boring rules that matter',
        table: {
          headers: ['Rule', 'What to do', 'What fails'],
          rows: [
            ['Helmet', 'Wear one that fits. Carry a second for a passenger', 'A chin-strap hanging off the elbow on the bypass'],
            ['Side of the road', 'Left. The opposite of the US and most of Europe', 'The first right turn out of the shop'],
            ['Night and drink', 'Neither on a rental', 'Pai canyon at 22:00. Island beach road after the second bucket'],
            ['Insurance', 'A policy that names motorcycles, not just "vehicles"', 'Travel insurance that voids two-wheel claims'],
            ['Passport as deposit', 'Prefer a cash deposit or a shop that takes a card hold', 'A shop that keeps the passport overnight'],
          ],
        },
      },
      {
        id: 'where',
        title: 'Where a scooter is the wrong machine',
        paragraphs: [
          'Bangkok: BTS, MRT, Grab. Chiang Mai Old City: walk and Grab. Pai loop: van unless you already ride. Phangan and Tao hills: sand, grades, and songthaew math. Lanta west-coast road: fine if you already ride and the hotel is mid-island.',
          'US Embassy driving notes still point residents at the Department of Land Transport for a Thai licence. Tourists should not plan a DLT morning on a 14-day trip. Take the licensed van to Pai and the songthaew on Tao.',
        ],
      },
    ],
    portraits: [
      { title: 'Chiang Mai to Pai', href: '/get-there/chiang-mai-to-pai', photo: '/photos/northern.jpg' },
      { title: 'Grab and BTS', href: '/plan/grab-and-bts', photo: '/photos/bts.jpg' },
      { title: 'Koh Tao', href: '/koh-tao', photo: '/photos/koh-tao.jpg' },
      { title: 'Koh Lanta', href: '/koh-lanta', photo: '/photos/koh-lanta.jpg' },
    ],
    affiliates: [
      stay('Skip the rental', 'Trip.com', 'Sleep where dinner is a walk if you will not ride.', stayLink('chiang-mai'), '/photos/chiang-mai.jpg'),
      klook('Cars and vans', 'Tours', 'A driver to the White Temple or Erawan beats a first-week scooter story.', klookTours('Thailand private car'), '/photos/northern.jpg'),
    ],
    faqs: [
      {
        q: 'Will the shop rent without a motorcycle licence?',
        a: 'Many will. That is a shop problem, not a legal one. The checkpoint and the insurer still treat you as unlicensed.',
      },
      {
        q: 'Is a 125 cc "automatic" different?',
        a: 'No. Still a motorcycle. Still category A on the IDP.',
      },
      {
        q: 'What about cars?',
        a: 'A car licence plus an IDP that includes cars is the tourist path for a car. Drive on the left. Do not take a rental onto a Raja ferry unless the contract says so.',
      },
    ],
  },
  {
    path: '/plan/songkran-and-public-holidays',
    title: 'Songkran and public holidays',
    description:
      'Songkran 2027 is Tuesday 13 to Thursday 15 April on the Bank of Thailand list. Trains and hotels sell out. Banks close. Buddhist holy days ban alcohol sales.',
    lede: 'Songkran is the Thai New Year water festival, Tuesday 13 to Thursday 15 April 2027. Book it on purpose, or leave the Old City that week. Thai holidays close banks and Immigration, not noodle shops.',
    schema: 'Article',
    crumbs: [
      { name: 'Plan', href: '/plan' },
      { name: 'Songkran and public holidays', href: '/plan/songkran-and-public-holidays' },
    ],
    facts: [
      { label: 'Songkran 2027', value: 'Tuesday 13 to Thursday 15 April' },
      { label: 'What closes', value: 'Banks, government, many Immigration counters' },
      { label: 'What stays open', value: 'Malls, 7-Eleven, restaurants, most boats' },
      { label: '16 Dec 2026', value: 'Extra holiday for banks and specialized institutions' },
    ],
    chips: ['13 to 15 April 2027', 'Book trains early', 'Dry holy days'],
    photo: '/photos/bangkok.jpg',
    paragraphs: [
      'Songkran is known as the mid-April water festival that sells out trains and hotels. On the Bank of Thailand list for 2027, Songkran is Tuesday 13 to Thursday 15 April. That notification has 18 dates, including Monday substitutions when a holiday falls on a weekend. Wednesday 16 December 2026 is an extra special holiday for financial institutions and specialized financial institutions. It sits on the Bank of Thailand holiday page, not inside the 2027 list. Check that page the month you fly. Cabinets can still add bridge days.',
      'Songkran is a water festival, not a temple circuit in the Old City. Chiang Mai moat, Bangkok Khao San, and Pai turn into hose fights. If that is why you came, book the stay and the train 90 days out (SRT advance window). If it is not, leave the Old City or leave the north that week.',
    ],
    sections: [
      {
        id: 'calendar',
        title: '2027 bank holidays',
        table: {
          headers: ['Date', 'Holiday', 'Planner note'],
          rows: [
            ['Fri 1 Jan', 'New Year\'s Day', 'New Year travel. Domestic flights fill.'],
            ['Mon 22 Feb', 'Substitution for Makha Bucha (Sun 21 Feb)', 'Alcohol ban on the Sunday holy day'],
            ['Tue 6 Apr', 'Chakri Memorial Day', 'Banks close. Temples still take a morning'],
            ['Tue 13 to Thu 15 Apr', 'Songkran Festival', 'Water. Sold-out sleepers. Book or avoid the Old City.'],
            ['Mon 3 May', 'Substitution for National Labor Day (Sat 1 May)', 'Banks close on the Monday'],
            ['Tue 4 May', 'Coronation Day', 'Back to back with the Monday off'],
            ['Thu 20 May', 'Visakha Bucha Day', 'Alcohol ban on the holy day'],
            ['Thu 3 Jun', 'Queen Suthida\'s birthday', 'Banks close'],
            ['Mon 19 Jul', 'Substitution for Asarnha Bucha (Sun 18 Jul)', 'Alcohol ban on the Sunday holy day'],
            ['Wed 28 Jul', 'King\'s birthday', 'Banks close'],
            ['Thu 12 Aug', 'Queen Sirikit\'s birthday and Mother\'s Day', 'Banks close'],
            ['Wed 13 Oct', 'King Bhumibol Memorial Day', 'Banks close'],
            ['Mon 25 Oct', 'Substitution for Chulalongkorn Day (Sat 23 Oct)', 'Banks close on the Monday'],
            ['Mon 6 Dec', 'Substitution for Father\'s Day and National Day (Sun 5 Dec)', 'Bangkok weekend crowds move'],
            ['Fri 10 Dec', 'Constitution Day', 'Banks close'],
            ['Fri 31 Dec', 'New Year\'s Eve', 'The next New Year stack starts here'],
          ],
        },
      },
      {
        id: 'practice',
        title: 'What actually breaks',
        paragraphs: [
          'Immigration extensions that land on a holiday move to the next working day. Do not assume a specific office is open. TDAC is digital and does not care about Songkran. Park booths and Fine Arts sites usually sell tickets. Erawan and Cheow Lan still want cash when the ATMs have queues.',
          'Alcohol bans on Makha Bucha, Visakha Bucha, Asarnha Bucha, Khao Phansa, and Wan Ok Phansa are 24 hours and nationwide. The bank holiday can fall on the next Monday when the holy day is a Sunday. Fines hit the vendor. Your beach club will sell food and shrug. Confirm dry hours that week.',
          'The Islamic Bank of Thailand also closes for Eid al-Fitr and Eid al-Adha when the Sheikhul Islam Office announces them and the day is not already a listed holiday or a weekend. Branches in Narathiwat, Pattani, Yala, Satun, and Songkhla add those days plus Chinese New Year on the same rule.',
          'Chinese New Year is not a Thai public holiday and still fills Phuket and Samui with regional visitors. Thai long weekends fill Hua Hin and Kanchanaburi. Island boats keep a board.',
        ],
      },
    ],
    portraits: [
      { title: 'When to go', href: '/plan/when-to-go', photo: '/photos/phuket.jpg' },
      { title: 'Monsoon and burn season', href: '/plan/monsoon-and-burn-season', photo: '/photos/phuket.jpg' },
      { title: 'Visas and TDAC', href: '/plan/visas-and-tdac', photo: '/photos/bangkok.jpg' },
      { title: 'Trains and ferries', href: '/plan/trains-and-ferries', photo: '/photos/chiang-mai.jpg' },
    ],
    affiliates: [
      stay('Book Songkran on purpose', 'Trip.com', 'Old City and Nimman sell out. So does Pai.', stayLink('chiang-mai'), '/photos/chiang-mai.jpg'),
      trains('Holiday sleepers', 'Trip.com', 'SRT opens about 90 days ahead. Songkran and New Year vanish first.', trainLink('Bangkok', 'Chiang Mai'), '/photos/bts.jpg'),
      flights('Holiday hops', 'Trip.com', 'BKK-CNX and BKK-HKT on long weekends are not walk-up fares.', flightLink('BKK', 'CNX'), '/photos/chiang-mai.jpg'),
    ],
    faqs: [
      {
        q: 'Will my ferry run on Songkran?',
        a: 'Usually. The people problem is the seat to the pier, not the catamaran. Book the Lomprayah or the USM hop early. Confirm the boat if a swell shares the week.',
      },
      {
        q: 'Can you tour temples during Songkran?',
        a: 'Yes, early, in clothes you do not mind wet. After 10:00 in the Old City you are in the festival whether you booked it or not.',
      },
      {
        q: 'Do I need extra cash?',
        a: 'Yes. Banks close. ATMs run out in Pai and on small islands. Withdraw in Chiang Mai or Bangkok before you ride 1095.',
      },
    ],
  },
  {
    path: '/plan/thailand-vs-vietnam',
    title: 'Thailand vs Vietnam: which country for a first trip',
    description:
      'Compare Thailand and Vietnam for a first Southeast Asia trip in 2026: daily costs, visas, weather, trains, and how to split two weeks.',
    lede: 'Pick Thailand when the trip is one beach coast plus a city you can ride on the BTS. Pick Vietnam when you want Hanoi or Ho Chi Minh food, a long train, and a lower city food bill.',
    schema: 'Article',
    crumbs: [
      { name: 'Plan', href: '/plan' },
      { name: 'Thailand vs Vietnam', href: '/plan/thailand-vs-vietnam' },
    ],
    facts: [
      { label: 'Verdict', value: 'Thailand for one beach coast. Vietnam for food and the long coast.' },
      { label: 'Thailand day', value: '1,500 to 2,500 THB budget in Bangkok or Chiang Mai' },
      { label: 'Vietnam day', value: 'Worked city floor about 333,556 VND, not a quote' },
      { label: 'Entry', value: 'Thailand 30 days plus TDAC. Vietnam e-visa up to 90 days.' },
    ],
    chips: ['30-day TDAC', '90-day e-visa', 'Two beach calendars'],
    photo: '/photos/tvv-ha-long.jpg',
    paragraphs: [
      'Use this page to pick one country, or to split a longer trip. A first week should not try to hold Phuket and Hanoi. The Thailand city bands below are the same planning ranges as [budget and long stay](/plan/budget-and-long-stay). The Vietnam lines are a worked floor from one Hanoi hostel homepage plus Numbeo meal and bus prices, not a national average.',
    ],
    sections: [
      {
        id: 'verdict',
        title: 'Quick verdict',
        lead: true,
        table: {
          headers: ['', 'Thailand', 'Vietnam'],
          rows: [
            ['Best fit', 'One beach coast and a BTS city', 'Street food, a long train, Hanoi or Ho Chi Minh'],
            ['Budget day', '1,500 to 2,500 THB (about 44 to 74 USD)', '333,556 VND worked floor (about 13 USD)'],
            ['Mid day, room shared', '3,500 to 6,500 THB (about 103 to 191 USD)', '759,640 VND worked floor (about 30 USD)'],
            ['Comfort day', '8,000 to 15,000 THB (about 235 to 441 USD)', 'Price the hotel. No national band here.'],
            ['Entry', '30 days visa-free for listed passports, plus TDAC', 'e-visa up to 90 days, or 45 days for 12 passports'],
            ['Beach window', 'Andaman Nov to Apr. Gulf Jan to Sep.', 'North and south Nov to Apr. Central coast Feb to Aug.'],
          ],
        },
      },
      {
        id: 'who',
        title: 'Who each country suits',
        bullets: [
          '**Thailand:** a first beach week, a family that wants one resort bay, or anyone who wants Grab plus the BTS and a 30-day stamp instead of a visa application. Sleep in Bangkok or Chiang Mai, then one coast. Read [when to go](/plan/when-to-go) before you name the coast.',
          '**Vietnam:** a first trip built around food and cities, a north-to-south ride, or a longer stay on the e-visa. Hanoi, Ho Chi Minh City, Hoi An, and the central coast are the usual spine. City notes sit on [Hanoi](https://vietnam-travelguide.com/hanoi/), [Ho Chi Minh City](https://vietnam-travelguide.com/ho-chi-minh-city/), and [Hoi An](https://vietnam-travelguide.com/hoi-an/).',
          '**Not both in seven days:** the flight between them eats a day. Use the split section only when you have two weeks.',
        ],
      },
      {
        id: 'costs',
        title: 'What a day costs in 2026',
        paragraphs: [
          'Thailand figures are one person in Bangkok or Chiang Mai, outside Songkran and the December to February hotel spike. They cover the bed, meals, and local rides. They leave out the flight in, a boat day, and alcohol. USD uses the Bank of Thailand reference rate of 34.014 THB per USD on 26 November 2026.',
          'Vietnam figures are a floor, not a typical day. Nexy Hostel in the Hanoi Old Quarter listed dorms from 6 USD and private rooms from 30 USD on its homepage on 27 November 2026. At the State Bank of Vietnam central rate of 25,676 VND per USD on 26 November 2026 (Vietnam News Agency), that is 154,056 VND and 770,280 VND. Numbeo Hanoi, last update 26 November 2026, lists an inexpensive restaurant meal at 52,500 VND, a mid-range meal for two at 600,000 VND, and a one-way local ticket at 11,000 VND.',
        ],
        bullets: [
          '**Thailand budget:** 1,500 to 2,500 THB, about 44 to 74 USD. A dorm is often 400 to 900 THB inside that band.',
          '**Thailand mid:** 3,500 to 6,500 THB, about 103 to 191 USD, when two people share the room. A solo traveler pays the whole room.',
          '**Thailand comfort:** 8,000 to 15,000 THB, about 235 to 441 USD. Islands sit above the city band.',
          '**Vietnam budget floor:** 154,056 + three meals at 52,500 + two rides at 11,000 = 333,556 VND, about 13 USD. Many dorms cost more than the "from" rate, and December to February rooms rise.',
          '**Vietnam mid floor, room shared by two:** half of 770,280 is 385,140. Add 300,000 for one share of the mid-range meal, 52,500 for a second meal, and 22,000 for two rides. That is 759,640 VND, about 30 USD.',
          '**Vietnam comfort:** search the hotel for your dates. This page does not print a national comfort band. Tet and the November to February peak are not the floor above.',
        ],
      },
      {
        id: 'visas',
        title: 'Visas and entry',
        paragraphs: [
          'Rules below are for a tourist trip on a US, UK, or most EU passport. The officer still decides entry. Read [visas and TDAC](/plan/visas-and-tdac) and the government sites before you fly. Checked against those pages on 27 November 2026.',
        ],
        bullets: [
          '**Thailand:** from 15 September 2026 the 60-day exemption is over. The Government PRD notice of 4 September 2026 sets a 30-day visa exemption for tourism for 60 countries and territories. The Washington Thai Embassy page, updated 24 November 2026, includes US passports. File the free TDAC at tdac.immigration.go.th within 3 days before arrival. It is not a visa. The same embassy page asks for 20,000 THB per person or 40,000 THB per family. The London embassy also limits visa-exempt land entries to twice per calendar year.',
          '**Vietnam e-visa:** the Immigration Department portal says an e-visa is valid for a maximum of 90 days, single or multiple entry. Apply on evisa.gov.vn or thithucdientu.gov.vn. The fee is not refunded if the application is refused. Enter and exit through a gate on the e-visa list. This page does not print a fee, because the portal page checked on 27 November 2026 states that a fee is charged and does not print the amount.',
          '**Vietnam 45 days without a visa:** Resolution 44/NQ-CP of 7 March 2025 grants 45 days from the entry date, for any passport type and purpose, to Germany, France, Italy, Spain, the United Kingdom, Russia, Japan, South Korea, Denmark, Sweden, Norway, and Finland. It runs from 15 March 2025 through 14 March 2028. The US is not on that list, so a US passport uses the e-visa for a mainland trip.',
        ],
      },
      {
        id: 'weather',
        title: 'Weather and best months',
        paragraphs: [
          'Thailand is two beach calendars. The Andaman (Phuket, Krabi, Phi Phi) is easier from November to April. The Gulf (Samui, Phangan, Tao) is easier from January to September. Month-by-month Krabi rain is on [Krabi and Phi Phi weather](/plan/krabi-and-koh-phi-phi-weather). The coast choice is on [when to go](/plan/when-to-go).',
          'Vietnam numbers are 1991 to 2020 normals on the WMO World Weather Information Service, supplied by the Viet Nam Meteorological and Hydrological Administration, read on 27 November 2026. A storm can beat the monthly average. The Vietnam season page is [when to go](https://vietnam-travelguide.com/plan/when-to-go/).',
        ],
        table: {
          headers: ['Gauge', 'Drier stretch', 'Harder stretch', 'A number from the record'],
          rows: [
            ['Hanoi', 'November to April', 'May to September', 'February 19 mm. August 335 mm. January high 20 C.'],
            ['Da Nang (Hoi An coast)', 'February to August', 'September to December', 'February 22 mm. October 658 mm.'],
            ['Ho Chi Minh City', 'December to April', 'May to November', 'February 8 mm. September 273 mm.'],
          ],
        },
        bullets: [
          '**Thailand beaches:** December to February if you want Bangkok and the Andaman. July if you want Samui and can take Bangkok heat.',
          '**Vietnam north:** November to April for Hanoi, Ninh Binh, and Ha Long. Pack a layer in January.',
          '**Vietnam centre:** book Da Nang and Hoi An for February to August. Do not put a beach week on that coast in October.',
          '**Vietnam south:** December to April for Ho Chi Minh City. The UK FCDO puts the tropical storm season at May to November.',
        ],
      },
      {
        id: 'choice',
        title: 'Beaches, culture, and food',
        bullets: [
          '**Beaches:** Thailand is the easier first beach trip. Pick one sea and stay there. Vietnam beaches are real, and they are a different product from the city trip: [Da Nang](https://vietnam-travelguide.com/da-nang/), [Nha Trang](https://vietnam-travelguide.com/nha-trang/), and [Phu Quoc](https://vietnam-travelguide.com/phu-quoc/).',
          '**Culture:** Thailand is temple mornings. The Grand Palace gate, and the tuk-tuk that says it is closed, are on the [Grand Palace page](/attractions/grand-palace-and-wat-phra-kaew). Vietnam is old streets and river towns: [Hanoi](https://vietnam-travelguide.com/hanoi/), [Hoi An](https://vietnam-travelguide.com/hoi-an/), [Hue](https://vietnam-travelguide.com/hue/), [Ninh Binh](https://vietnam-travelguide.com/ninh-binh/), and [Ha Long](https://vietnam-travelguide.com/ha-long/).',
          '**Food:** a Thai street plate in the city band is often 60 to 150 THB. A Hanoi inexpensive restaurant meal on the Numbeo update of 26 November 2026 is 52,500 VND. Start with [Thai food](/thai-food) or the [Vietnamese food guide](https://vietnam-travelguide.com/food/).',
        ],
      },
      {
        id: 'around',
        title: 'Getting around',
        paragraphs: [
          'Book the long leg before you book the boat. Thailand trains and ferries are on [trains and ferries](/plan/trains-and-ferries). Bag rules are on [domestic flights](/plan/domestic-flights-and-baggage). Bangkok taps and Grab are on [Grab and BTS](/plan/grab-and-bts).',
        ],
        table: {
          headers: ['Leg', 'Thailand', 'Vietnam'],
          rows: [
            ['City', 'BTS, MRT, Grab, or Bolt. A 2026 BTS tap starts at 17 THB.', 'City bus or Grab. Match the car to the app.'],
            ['North overnight', 'SRT 9 and 10, about 12 hours. A lower berth is often 800 to 1,400 THB.', 'Not the same ride. Hanoi to the centre is a shorter train or a sleeper bus.'],
            ['Long north-south', 'Fly. The southbound train is not the first-trip move.', 'SE1 leaves Hanoi at 21:45 and reaches Saigon at 06:30 two mornings later (32 hours 45 minutes). SE2 leaves Saigon at 20:35 and reaches Hanoi at 05:42 two mornings later. Times from the Vietnam Railways timetable read on 27 November 2026. Fares change by train and date. Check dsvn.vn.'],
            ['Beach hop', 'Morning ferry. Andaman boats cancel in the southwest monsoon.', 'Fly Da Nang or Phu Quoc, or a sleeper bus whose voucher names the depot.'],
          ],
        },
      },
      {
        id: 'safety',
        title: 'Safety and common scams',
        bullets: [
          '**Thailand taxis:** use a meter or Grab, and match the plate to the app. A tuk-tuk that says the Grand Palace is closed is a shop ride. Walk to the gate. Tourist Police are on 1155.',
          '**Passports and jet skis:** the UK FCDO says not to hand your passport over as a guarantee for a motorcycle or jet-ski rental. Photograph the machine before you start.',
          '**Drinks:** in both countries, do not leave a drink or take one from a stranger. Pre-book the ride back.',
          '**Vietnam airport rides:** the UK FCDO says to be wary of free bus transfers to hotels unless you booked them, and to book the whole Grab or Xanh SM trip in the app.',
          '**Places a first beach trip skips:** the UK FCDO page, still current on 27 November 2026, advises against all but essential travel to Pattani, Yala, Narathiwat, four southern districts of Songkhla, and areas within 20 km of the Cambodia land border.',
        ],
      },
      {
        id: 'both',
        title: 'Do both',
        paragraphs: [
          'Fourteen days can hold two Thai cities and one city in Vietnam. Use [14 days Thailand and Vietnam](/itineraries/14-days-thailand-vietnam-first-timer). Sixteen days can hold one Thai coast and a Vietnam coast. Use [16 days on the coasts](/itineraries/16-days-thailand-vietnam-coasts). Keep Phuket and Samui off the same Thai half.',
          'Open the Vietnam city you will actually sleep in: [Hanoi](https://vietnam-travelguide.com/hanoi/), [Ho Chi Minh City](https://vietnam-travelguide.com/ho-chi-minh-city/), [Da Nang](https://vietnam-travelguide.com/da-nang/), or [Hoi An](https://vietnam-travelguide.com/hoi-an/). File TDAC and the Vietnam e-visa or exemption before you buy the hop you cannot move.',
        ],
      },
    ],
    portraits: [
      { title: 'When to go', href: '/plan/when-to-go', photo: '/photos/tvv-my-khe.jpg' },
      { title: 'Krabi and Phi Phi weather', href: '/plan/krabi-and-koh-phi-phi-weather', photo: '/photos/tvv-railay.jpg' },
      { title: '14 days, both countries', href: '/itineraries/14-days-thailand-vietnam-first-timer', photo: '/photos/tvv-hoi-an-night.jpg' },
      { title: 'Visas and TDAC', href: '/plan/visas-and-tdac', photo: '/photos/tvv-palace.jpg' },
    ],
    affiliates: [
      stay(
        'Bangkok first nights',
        'Trip.com',
        'Use this if Thailand is the landing. Name a BTS neighbourhood before you file TDAC.',
        stayLink('bangkok'),
        '/photos/tvv-chao-phraya.jpg',
      ),
      flights(
        'Bangkok to Hanoi',
        'Trip.com',
        'The hop if Vietnam is the country, or the second half of a two-week split.',
        flightLink('BKK', 'HAN'),
        '/photos/tvv-bkk-plane.jpg',
      ),
      klook(
        'Phi Phi boat',
        'Klook',
        'Only if the Andaman week is the beach. Read the cancel line before you pay.',
        klookIslandHopping('Phi Phi Maya Bay'),
        '/photos/tvv-longtail.jpg',
      ),
    ],
    faqs: [
      {
        q: 'Is Thailand or Vietnam cheaper in 2026?',
        a: 'A worked Hanoi floor of a dorm listed from 6 USD, three inexpensive meals, and two local rides is 333,556 VND, about 13 USD, on 27 November 2026 rates. The Thailand city budget band is 1,500 to 2,500 THB, about 44 to 74 USD, and it already includes a bed. The Vietnam number is a floor from one hostel homepage, not a promise that the country costs a third as much.',
      },
      {
        q: 'Do you need a visa for Thailand and for Vietnam?',
        a: 'For a US, UK, or most EU passport, Thailand is 30 days visa-free for tourism from 15 September 2026, plus a free TDAC. Vietnam issues an e-visa for up to 90 days. Twelve countries, including the UK, get 45 days visa-free through 14 March 2028. A US passport is not on that list.',
      },
      {
        q: 'Which country has the better beaches?',
        a: 'Thailand, if the trip is a beach. The Andaman is easier from November to April and the Gulf from January to September. Vietnam beaches at Da Nang, Nha Trang, and Phu Quoc are a separate trip from the Hanoi food week. The central coast is the wet one from September to December.',
      },
      {
        q: 'Can you visit Thailand and Vietnam in one trip?',
        a: 'Yes in 14 or 16 days, not in a first week. Use the 14-day city route or the 16-day coast route, keep one Thai coast, and file both entry forms before you fly.',
      },
    ],
  },
  {
    path: '/plan/hat-yai-and-songkhla',
    title: 'Hat Yai and Songkhla',
    description:
      'Use Hat Yai for markets and fried chicken, then add Songkhla old town and Samila Beach as a calm half-day or one night on the coast.',
    lede: 'Hat Yai is known for food, markets, and Malaysian and Singaporean weekenders. Songkhla old town and Samila Beach fit a calm half-day or one night.',
    schema: 'Article',
    crumbs: [
      { name: 'Plan', href: '/plan' },
      { name: 'Hat Yai and Songkhla', href: '/plan/hat-yai-and-songkhla' },
    ],
    facts: [
      { label: 'Airport', value: 'HDY, about 12 km and 20 minutes to town' },
      { label: 'Train', value: 'Overnight, about 14 to 16 hours' },
      { label: 'Songkhla', value: 'About 30 km on Highway 407, 30 to 40 minutes' },
      { label: 'Wet months', value: 'November 324 mm at Hat Yai Airport' },
    ],
    chips: ['HDY', 'Overnight train', 'Samila'],
    photo: '/photos/hy-city.jpg',
    paragraphs: [
      'Sleep in Hat Yai if the point is food and a late market. Add Songkhla when you want a beach morning and an old town. Two or three nights is the right size. [Koh Lipe](/koh-lipe) is a different trip: HDY, then a van to Pak Bara.',
      'Plates and hours for the fried chicken and the morning dim sum are on [Hat Yai food](/thai-food/hat-yai). A piece of fried chicken is 20 to 70 THB.',
    ],
    sections: [
      {
        id: 'why',
        title: 'Why go',
        bullets: [
          '**Hat Yai:** the deep south hub. Kim Yong Market, the Asean night market, and a weekend crowd from Malaysia and Singapore.',
          '**Songkhla:** the calm half. Old-town shophouses, Samila Beach, and the mermaid statue. One night is enough if Hat Yai is the base.',
          '**Not a beach week:** the sand is a morning, not the reason you booked seven nights.',
        ],
      },
      {
        id: 'arrive',
        title: 'Getting there',
        paragraphs: [
          'Don Mueang to Hat Yai (HDY) is often about 1 hour 30 minutes nonstop. Suvarnabhumi has flights too. Price the live ticket. Airline notes put the airport about 12 km and around 20 minutes from Hat Yai town.',
        ],
        table: {
          headers: ['Way in', 'Time', 'What to know'],
          rows: [
            [
              'Flight to HDY',
              'About 1 hour 30 minutes from Don Mueang',
              'The airport note lists a city van at 100 THB toward Lee Gardens and Kim Yong, and a minibus at 60 THB on a daytime run.',
            ],
            [
              'Overnight train',
              'About 14 to 16 hours',
              '2026 timetable samples list about five overnight trains from Krung Thep Aphiwat to Hat Yai Junction, including Special Express 31, 37, and 45. Confirm the set and the fare on SRT. The ride is [trains and ferries](/plan/trains-and-ferries).',
            ],
            [
              'From Malaysia by road',
              'Sadao or Padang Besar',
              'Sadao is the Bukit Kayu Hitam road border. Thai Immigration lists it daily 05:00 to 23:00, and Padang Besar road daily 05:00 to 21:00. Malaysia is one hour ahead. Confirm both sides: the Sadao gate changed in 2026.',
            ],
            [
              'From Malaysia by train',
              'Padang Besar rail',
              'The international train uses Padang Besar. UK advice, current on 2 December 2026, says avoid the Hat Yai to Padang Besar line unless the trip is essential. The Bangkok overnight ends at Hat Yai Junction. It is a different ride.',
            ],
          ],
        },
      },
      {
        id: 'between',
        title: 'Hat Yai to Songkhla',
        bullets: [
          '**Distance:** about 30 km on Highway 407, about 30 to 40 minutes to Songkhla town. Van, bus, or Grab. Pay the Grab quote in the app. City taps are on [Grab and BTS](/plan/grab-and-bts).',
          '**Ko Yo:** a side trip off Highway 407 over the Tinsulanonda bridge. Add about an hour.',
          '**Base:** Hat Yai if you fly or take the train the next day. Songkhla if the beach morning is the point of night two.',
        ],
      },
      {
        id: 'stay',
        title: 'Where to stay',
        paragraphs: [
          'Search areas, then the live rate. These are neighbourhoods, not hotel names.',
        ],
        bullets: [
          '**Niphat Uthit:** Kim Yong and the night food. Walkable, and loud until late.',
          '**Lee Gardens and Central Festival:** malls and the Asean night market. Still central, quieter than the market grid.',
          '**Hat Yai Junction:** use it when the train is the arrival or the way out.',
          '**Songkhla old town or Samila:** one night for the beach. Do not make it the airport night unless the flight is late morning.',
        ],
      },
      {
        id: 'eat',
        title: 'What to eat',
        paragraphs: [
          'Start with the city map on [Hat Yai food](/thai-food/hat-yai). Two named plates cover a first day.',
        ],
        bullets: [
          '**Fried chicken:** turmeric garlic bird in front of Kim Yong, 20 to 70 THB a piece. The stall page is [Hat Yai fried chicken](/thai-food/hat-yai--gai-tod-hat-yai).',
          '**Dim sum:** morning only, closed by early afternoon. The room is [Gookchai dim sum](/thai-food/hat-yai--dim-sum-gookchai).',
          '**Night:** the Asean night market, near Lee Gardens, is the walk after dinner. Kim Yong is the daytime market.',
        ],
      },
      {
        id: 'sights',
        title: 'What to see',
        bullets: [
          '**Kim Yong and the Asean night market:** dry goods by day, the night market after dark. Eat, then walk.',
          '**Khlong Hae floating market:** west of town, a weekend outing. Do not plan it for a Monday.',
          '**Songkhla old town:** shophouses and street murals around Nang Ngam Road. A morning, not a full day.',
          '**Samila Beach:** the mermaid statue is the photo on the sand. Pair it with the old town.',
          '**Ko Yo and the Tinsulanonda bridge:** a side trip off Highway 407, not the road between the towns.',
          '**Khao Tang Kuan:** the chedi hill above Songkhla, with the lake on one side and the gulf on the other.',
        ],
      },
      {
        id: 'days',
        title: 'Two to three days',
        bullets: [
          '**Day 1, Hat Yai:** land, or step off the train. Fried chicken at Kim Yong. Asean night market after dark.',
          '**Day 2, Songkhla:** old town and Samila. Ko Yo is a detour, not on the way. Sleep in Songkhla or ride back.',
          '**Day 3:** Khlong Hae if it is a weekend, or Khao Tang Kuan if it is not. Then HDY, or the night train north. Leave a gap before a long-haul out of Bangkok.',
        ],
      },
      {
        id: 'practical',
        title: 'Weather, safety, money, SIM',
        paragraphs: [
          'Rain figures are WMO 1991 to 2020 normals for Hat Yai Airport, station 48569. A rain day here is at least 1 mm. Songkhla town, station 48568, is wetter in the same months: November averages 587.9 mm. The coast gauge is not the airport gauge.',
        ],
        table: {
          headers: ['Month', 'Hat Yai Airport rain', 'Days with 1 mm or more', 'Planner note'],
          rows: [
            ['November', '324.3 mm', '18.3', 'Wettest month on this gauge. Flood risk in town.'],
            ['December', '275.0 mm', '15.2', 'Still the heavy stretch. Do not book a tight same-day exit.'],
            ['January', '88.1 mm', '6.2', 'Lighter. Not a promise of dry streets.'],
            ['February', '29.9 mm', '2.8', 'Driest month on this gauge.'],
          ],
        },
        bullets: [
          '**Floods:** November and December are when Hat Yai streets flood. A red-alert week is a reason to move the flight, not to wade to the station.',
          '**Coast choice:** this is not the Andaman calendar. Month notes for the wider trip are on [monsoon and burn season](/plan/monsoon-and-burn-season).',
          '**Safety:** the UK FCDO page, still current on 2 December 2026, advises against all but essential travel to Pattani, Yala, Narathiwat, and the Songkhla districts of Chana, Thepha, Na Thawi, and Saba Yoi. It also advises against the Hat Yai to Padang Besar train. Hat Yai city and Songkhla town are not those four districts. Read your own government\'s current advice before you go.',
          '**Border rules:** a land crossing is still an entry. Hours, the twice-a-year limit, and the Padang Besar train warning are on [land borders](/plan/land-borders). Read [visas and TDAC](/plan/visas-and-tdac) before you use Sadao as a border run.',
          '**Money:** the airport city van is 100 THB. Cards work in malls. Keep cash for stalls. ATM fees are on [money, ATMs, and PromptPay](/plan/money-atms-and-promptpay).',
          '**SIM:** buy at the airport or a mall counter before you need a map. Packs are on [eSIM and SIM cards](/plan/esim-and-sim-cards).',
          '**Bags on the hop:** cabin limits are on [domestic flights](/plan/domestic-flights-and-baggage).',
        ],
      },
    ],
    portraits: [
      { title: 'Hat Yai food', href: '/thai-food/hat-yai', photo: '/photos/hy-khlong-hae.jpg' },
      { title: 'Trains and ferries', href: '/plan/trains-and-ferries', photo: '/photos/hy-bridge.jpg' },
      { title: 'Koh Lipe', href: '/koh-lipe', photo: '/photos/hy-airport.jpg' },
      { title: 'Money and ATMs', href: '/plan/money-atms-and-promptpay', photo: '/photos/hy-old-town.jpg' },
    ],
    affiliates: [
      transfer(
        'HDY airport car',
        'Trip.com',
        'Use this when the city van and a suitcase will not share a seat.',
        transferLink('HDY'),
        '/photos/hy-airport-gate.jpg',
      ),
      trains(
        'Bangkok to Hat Yai',
        'Trip.com',
        'Overnight from Krung Thep Aphiwat. Confirm the train number on SRT.',
        trainLink('Bangkok', 'Hat Yai'),
        '/photos/hy-station.jpg',
      ),
      klook(
        'Hat Yai food',
        'Klook',
        'A food walk if you will not split the group. The markets are still a walk.',
        klookTours('Hat Yai food'),
        '/photos/hy-tang-kuan.jpg',
      ),
    ],
    faqs: [
      {
        q: 'How long is Hat Yai to Songkhla?',
        a: 'About 30 km on Highway 407, about 30 to 40 minutes by van, bus, or Grab.',
      },
      {
        q: 'Is November a good month in Hat Yai?',
        a: 'November is the wettest month at Hat Yai Airport in the 1991 to 2020 record: 324.3 mm and 18.3 days with at least 1 mm. December is the next heavy month. February is the driest. Floods are a real risk in November and December.',
      },
      {
        q: 'Is Hat Yai inside the deep-south travel advice?',
        a: 'The UK FCDO page, still current on 2 December 2026, names Pattani, Yala, Narathiwat, and four Songkhla districts: Chana, Thepha, Na Thawi, and Saba Yoi. It also names the Hat Yai to Padang Besar train. Hat Yai city and Songkhla town are not those four districts. Check your own government\'s current advice.',
      },
      {
        q: 'Do you need cash in Hat Yai?',
        a: 'Yes for stalls. The airport city van is listed at 100 THB, and fried chicken is 20 to 70 THB a piece. Cards are for malls and many hotels. One ATM stop beats a string of small ones.',
      },
    ],
  },
  {
    path: '/plan/packing-for-the-heat',
    title: "What to pack for Thailand's heat",
    description:
      "Pack light for Thailand's heat: breathable clothes, a temple outfit, rain gear, DEET or picaridin, plus 220 V plugs and 100 ml liquids.",
    lede: "Thailand's heat is known for a hot season from about mid-February to mid-May, when Bangkok's April mean maximum is 35.7 C. It fits a first trip if you pack loose clothes, a temple outfit, and a small rain layer.",
    schema: 'Article',
    crumbs: [
      { name: 'Plan', href: '/plan' },
      { name: 'Packing for the heat', href: '/plan/packing-for-the-heat' },
    ],
    facts: [
      { label: 'Hot season', value: 'Mid-Feb to mid-May. Bangkok April mean max 35.7 C' },
      { label: 'Rain', value: 'Mid-May to mid-Oct. East coast south stays wet into December' },
      { label: 'Cool north', value: 'Chiang Mai January mean min 15.7 C' },
      { label: 'Power', value: '220 V, 50 Hz. Plug types A, B, C, and O' },
    ],
    chips: ['Light clothes', 'Temple dress', '100 ml liquids'],
    photo: '/photos/zz-pk-market.jpg',
    paragraphs: [
      'The season dates are the Thai Meteorological Department split: hot from about mid-February to mid-May, rainy from about mid-May to mid-October, cool from about mid-October to mid-February. In 2026 the rainy season began on 15 May. Temperatures below are 1991 to 2020 normals for Bangkok Metropolis (station 48455) and Chiang Mai (station 48327).',
      'Pack for one fork. A first week is Bangkok plus [Chiang Mai](/chiang-mai) or one coast, not both seas. The coast choice is on [when to go](/plan/when-to-go). The route is the [first week](/itineraries/first-week-7-days).',
    ],
    sections: [
      {
        id: 'seasons',
        title: 'What changes by season',
        table: {
          headers: ['Season', 'When', 'What to add'],
          rows: [
            [
              'Hot',
              'About mid-February to mid-May',
              'The lightest clothes and a hat. Bangkok April mean max 35.7 C, mean min 27.2 C. Chiang Mai April mean max 36.7 C.',
            ],
            [
              'Rainy',
              'About mid-May to mid-October',
              'A compact umbrella. Dengue risk is highest now. The south, especially the east coast, stays wet into December.',
            ],
            [
              'Cool, mainly the north',
              'About mid-October to mid-February',
              'A light layer for Chiang Mai evenings. January mean min 15.7 C. Bangkok December mean min is 23.2 C, so the coat stays home.',
            ],
          ],
        },
      },
      {
        id: 'clothes',
        title: 'Clothes that breathe',
        bullets: [
          '**Fabric:** loose cotton or linen, in a light colour. The Department of Disease Control recommends loose, light clothing against mosquitoes.',
          '**Two outfits:** shorts or a swim kit for the beach, and one long outfit for temples. Four or five changes are enough if you will wash.',
          '**Sun:** a hat you will actually wear after 10:00. Leave the heavy denim at home. It does not dry overnight.',
          '**North:** a light fleece or a long-sleeve layer for Chiang Mai, Pai, or Chiang Rai from about mid-October to mid-February. The lowest Chiang Mai reading in the 1991 to 2020 book is 3.8 C. That is a record, not a typical night.',
        ],
      },
      {
        id: 'temples',
        title: 'Temple dress',
        paragraphs: [
          'Cover shoulders and knees at a wat, and take your shoes off before you step into the hall. The [temple guide](/interests/temples-and-history) is the general rule. The Grand Palace is the strict gate.',
        ],
        bullets: [
          '**Grand Palace list:** no sleeveless shirts, vests, short tops, see-through tops, shorts, torn pants, tight pants, bike pants, mini skirts, pants-skirts, or sleepwear. That list is on the palace site.',
          '**Shoes:** slip-ons. They come off at the chapel door. Sandals are not on the banned list.',
          '**Ticket:** 500 THB for foreign adults, including Wat Phra Kaew and the textile museum. Open 08:30 to 16:30, last tickets 15:30. The gate notes are on the [Grand Palace page](/attractions/grand-palace-and-wat-phra-kaew).',
        ],
      },
      {
        id: 'bugs',
        title: 'Sun and mosquitoes',
        paragraphs: [
          'CDC says dengue is present across Thailand all year, with the peak in the rainy season. There is no medicine that prevents it. The useful pack is repellent, long sleeves at the hours mosquitoes bite, and a room that is screened or air-conditioned.',
        ],
        bullets: [
          '**Repellent:** DEET or picaridin, on the label. The Department of Disease Control says a product with 20% DEET lasts several hours, and that children under 4 should use a product under 10% DEET.',
          '**When:** the mosquitoes that spread dengue bite most in the early morning and late afternoon. Cover arms and legs then.',
          '**Sunscreen:** buy it after you land, or pack a bottle of 100 ml or less for the cabin. Reapply after you swim.',
          '**Net:** useful if the room is open to the night. A city hotel with air-con is the other fix.',
        ],
      },
      {
        id: 'rain',
        title: 'Rain, shoes, and laundry',
        bullets: [
          '**Rain:** a compact umbrella or a thin jacket. Bangkok rain is warm. A plastic cape is easy to buy if a storm catches you. Coast months are on [monsoon and burn season](/plan/monsoon-and-burn-season) and [Krabi and Phi Phi weather](/plan/krabi-and-koh-phi-phi-weather).',
          '**Shoes:** one pair of sandals that can get wet. Add closed shoes only for a trail, such as [Doi Inthanon](/chiang-mai/doi-inthanon) or [Khao Sok](/khao-sok).',
          '**Laundry:** hotels post a per-piece list. Ask before you hand a shirt over. Cities and beach towns also have wash shops and coin machines. In the hot season a rinsed shirt can dry overnight.',
        ],
      },
      {
        id: 'shops',
        title: 'Medicines and what to buy there',
        paragraphs: [
          'Bring the prescription you cannot skip. The Thai FDA allows medicines for personal use for up to 30 days. The London Thai Embassy says ordinary prescription drugs should travel in the original labelled container with a doctor\'s letter or prescription.',
        ],
        bullets: [
          '**Controlled drugs:** narcotic and psychotropic medicines need a Thai FDA permit before you fly. The embassy says to apply at least two weeks ahead at permitfortraveler.fda.moph.go.th. Read that page before you pack strong painkillers.',
          '**Boots and Watsons:** the UK FCDO names these, with GNC, as major retailers, and says smaller pharmacies vary. Buy sunscreen and insect repellent here.',
          '**7-Eleven:** the late shop for water and basic toiletries. It is not a substitute for your prescription.',
          '**Street stalls:** the FCDO says medicine sold on the street may not be genuine. Skip it.',
          '**Money:** shop stops sit inside the city daily bands on [budget and long stay](/plan/budget-and-long-stay).',
        ],
      },
      {
        id: 'power',
        title: 'Plugs, voltage, and cabin liquids',
        bullets: [
          '**Voltage:** 220 V at 50 Hz. MEA describes ordinary single-phase supply as 220 to 230 V. A charger labelled 100 to 240 V needs a plug adapter, not a voltage converter.',
          '**Plugs:** the Thai standard is type O, three round pins, in TIS 166-2549. Hotel sockets are usually hybrid and also take type A (two flat pins), type B (two flat pins plus an earth), and type C (two round pins). A UK three-pin plug does not fit.',
          '**Leave the dryer:** a 110 V-only hair dryer is the wrong tool. Do not pack it.',
          '**Cabin liquids:** leaving a Thai airport, each liquid, gel, or aerosol container in the cabin must be 100 ml or smaller. The container size counts, even if it is not full. One clear resealable bag, about 20 by 20 cm, total not over 1 litre, one bag per person. Medicines and baby milk can be extra in a reasonable amount if you show them. Bag weights are on [domestic flights](/plan/domestic-flights-and-baggage).',
        ],
      },
      {
        id: 'skip',
        title: 'What not to pack',
        bullets: [
          '**Vapes:** do not pack an e-cigarette, a vape, or refill liquid. Import has been prohibited since the Ministry of Commerce notification of 2014. The government still tells tourists not to bring them, and Customs still treats them as prohibited goods.',
          '**A winter coat:** useful only as a light layer in the north. Bangkok does not need it.',
          '**A suitcase of jeans:** they stay wet, and a wash shop is easier than the extra kilos.',
          '**Full-size bottles:** sunscreen, shampoo, and repellent over 100 ml belong in the checked bag, or on a Boots shelf after you land.',
        ],
      },
    ],
    portraits: [
      { title: 'When to go', href: '/plan/when-to-go', photo: '/photos/zz-pk-mist.jpg' },
      { title: 'Monsoon and burn season', href: '/plan/monsoon-and-burn-season', photo: '/photos/zz-pk-storm.jpg' },
      { title: 'Budget and long stay', href: '/plan/budget-and-long-stay', photo: '/photos/zz-pk-seven.jpg' },
      { title: 'Grand Palace', href: '/attractions/grand-palace-and-wat-phra-kaew', photo: '/photos/zz-pk-palace.jpg' },
    ],
    affiliates: [
      stay(
        'A layer for the north',
        'Trip.com',
        'Chiang Mai evenings in January are the cool part of this list. A screened or air-con room still matters for mosquitoes.',
        stayLink('chiang-mai'),
        '/photos/zz-pk-net.jpg',
      ),
      flights(
        'Bangkok to Chiang Mai',
        'Trip.com',
        'Four changes and a light layer fit a cabin bag if you will wash. This hop is the cool-night leg.',
        flightLink('BKK', 'CNX'),
        '/photos/zz-pk-laundry.jpg',
      ),
    ],
    faqs: [
      {
        q: "What should I pack for Thailand's heat?",
        a: 'Loose light clothes, a hat, sandals you can slip off, one outfit that covers shoulders and knees, and a compact umbrella. From about mid-October to mid-February in the north, add a light layer. Chiang Mai\'s January mean minimum is 15.7 C.',
      },
      {
        q: 'What is the dress code at Thai temples and the Grand Palace?',
        a: 'Cover shoulders and knees, and remove shoes at the hall. The Grand Palace also refuses sleeveless tops, shorts, torn or tight pants, bike pants, mini skirts, pants-skirts, and sleepwear. The foreign ticket is 500 THB. The gate is open 08:30 to 16:30, and the last tickets are at 15:30.',
      },
      {
        q: 'Do I need mosquito repellent for dengue?',
        a: 'Yes. CDC says dengue is present across Thailand all year, with the peak in the rainy season. Use a repellent with DEET or picaridin. The Department of Disease Control says 20% DEET lasts several hours, and that children under 4 should use a product under 10% DEET.',
      },
      {
        q: 'Are e-cigarettes and vapes allowed in Thailand?',
        a: 'Do not pack one. Import of e-cigarettes and refill liquid has been prohibited since the 2014 Ministry of Commerce notification. Customs still treats them as prohibited goods.',
      },
      {
        q: 'What plug and voltage does Thailand use?',
        a: '220 V and 50 Hz. The standard plug is type O. Hotel sockets usually also take types A, B, and C. A charger labelled 100 to 240 V needs only a plug adapter. Cabin liquids must be in containers of 100 ml or less.',
      },
    ],
  },
  {
    path: '/plan/bangkok-shopping',
    title: 'Where to shop in Bangkok',
    description:
      'Plan Bangkok shopping by shopper type: Siam malls, Pratunam and Platinum, ICONSIAM, EmQuartier, Chatuchak weekends, and the VAT refund.',
    lede: 'Bangkok shopping is known for BTS malls, a wholesale clothing grid at Pratunam, and Chatuchak on Saturday and Sunday. It fits a first trip if you pick one mall day and one market.',
    schema: 'Article',
    crumbs: [
      { name: 'Plan', href: '/plan' },
      { name: 'Bangkok shopping', href: '/plan/bangkok-shopping' },
    ],
    facts: [
      { label: 'Siam malls', value: 'Daily 10:00 to 22:00. BTS Siam' },
      { label: 'Platinum', value: 'Daily 09:00 to 20:00. BTS Chit Lom Exit 6' },
      { label: 'Chatuchak', value: 'Sat and Sun 09:00 to 18:00. MRT Kamphaeng Phet' },
      { label: 'VAT refund', value: '2,000 THB per shop per day. Ask for P.P.10' },
    ],
    chips: ['Siam', 'Pratunam', 'Chatuchak'],
    photo: '/photos/bs-paragon.jpg',
    paragraphs: [
      'Pick the shop for the thing you want, then the station. A first Bangkok stay does not need every mall. The wider map, including Chiang Mai and Phuket markets, is [markets and shopping](/interests/markets-and-shopping). Rail fares sit on [Grab and BTS](/plan/grab-and-bts).',
      'Sleep on [Siam and Silom](/bangkok/siam-silom) if the malls and Pratunam are the days. Sleep on [Phrom Phong](/bangkok/phrom-phong-and-thong-lo) if Emporium is the point. Neighbourhood picks are on [where to stay](/bangkok/where-to-stay).',
    ],
    sections: [
      {
        id: 'which',
        title: 'Which place for which shopper',
        table: {
          headers: ['You want', 'Go', 'Clock', 'Station'],
          rows: [
            ['Brand labels', 'Siam Paragon', 'Daily 10:00 to 22:00', 'BTS Siam Exit 3'],
            ['Younger fashion', 'Siam Center, then Siam Square', 'Mall daily 10:00 to 22:00', 'BTS Siam Exit 2'],
            ['Phones and small shops', 'MBK Center', 'Daily 10:00 to 22:00', 'BTS National Stadium'],
            ['Wholesale clothes', 'Platinum and Pratunam', 'Platinum 09:00 to 20:00', 'BTS Chit Lom Exit 6'],
            ['Sukhumvit labels', 'Emporium and EmQuartier', 'Daily 10:00 to 22:00', 'BTS Phrom Phong'],
            ['One river afternoon', 'ICONSIAM', 'Daily 10:00 to 22:00', 'Gold Line Charoen Nakhon'],
            ['Weekend stalls', 'Chatuchak', 'Sat and Sun 09:00 to 18:00', 'MRT Kamphaeng Phet'],
            ['A night market', 'Jodd Fairs Ratchada', 'Daily 17:00 to 01:00', 'MRT Thailand Cultural Centre Exit 4'],
          ],
        },
      },
      {
        id: 'siam',
        title: 'Siam, Siam Square, and MBK',
        paragraphs: [
          'Siam Paragon, Siam Center, and Siam Square share BTS Siam, the interchange of the Sukhumvit and Silom lines. Paragon posts daily 10:00 to 22:00 and says Exit 3 connects into the mall. Siam Center posts the same hours and says Exit 2 connects into that building. Siam Square is the open shop grid on the Exit 2 side. Those shops set their own closing time. Do not treat the mall clock as theirs.',
          'MBK Center, 444 Phayathai Road, also posts daily 10:00 to 22:00. Its own directions say BTS National Stadium (W1) has a walkway into the building. Use it for phones, souvenirs, and small shops. Use Paragon and Siam Center for tagged brand floors. The district page is [Siam and Silom](/bangkok/siam-silom).',
        ],
      },
      {
        id: 'pratunam',
        title: 'Pratunam and Platinum',
        paragraphs: [
          'Platinum Fashion Mall calls itself the wholesale fashion hub of Pratunam and posts daily 09:00 to 20:00. The address is 222/1398 Phetchaburi Road, Ratchathewi. Its tourist page says BTS Chit Lom Exit 6, then the R-Walk, and Airport Rail Link Ratchaprarop from the airport. It also lists Pratunam Pier. The street grid around the mall is the same wholesale district. Stall hours are not the mall clock.',
          'Go on a weekday morning if you want stock and a quieter floor. This is a shopping add-on, not a hotel base. The area page is [Victory Monument and Pratunam](/bangkok/victory-monument-and-pratunam).',
        ],
      },
      {
        id: 'iconsiam',
        title: 'ICONSIAM',
        paragraphs: [
          'ICONSIAM posts daily 10:00 to 22:00 at 299 Charoen Nakhon Road, Khlong San, on the west bank. ICONSIAM Hall says the Gold Line station Charoen Nakhon connects into the complex: BTS to Krung Thon Buri, then the Gold Line. That Gold Line ticket is separate from the green lines. A Krungthep Thanakom announcement, reported on 15 December 2025, set a flat fare of 17 THB from 1 January 2026. An older government guide still prints 16 THB. Read the gate.',
          'The Sathorn Pier shuttle is not a free mall boat. ICONSIAM Hall says a fare applies and lists the boat daily from 09:00 to 23:00, from Sathorn (BTS Saphan Taksin Exit 2) and from Si Phraya. Hotel boats are a different service. One late afternoon is enough. The district note is [ICONSIAM and Charoen Nakhon](/bangkok/iconsiam-and-charoen-nakhon).',
        ],
      },
      {
        id: 'em',
        title: 'Emporium and EmQuartier',
        paragraphs: [
          'Emporium (622 Sukhumvit Road) and EmQuartier (693 and 695 Sukhumvit Road) both post daily 10:00 to 22:00. Emporium publishes a transit map that pins the mall on BTS Phrom Phong. EmQuartier is the neighbouring building on that same station. Use this pair for Sukhumvit labels without crossing back to Siam. The stay note is [Phrom Phong and Thong Lo](/bangkok/phrom-phong-and-thong-lo).',
        ],
      },
      {
        id: 'markets',
        title: 'Chatuchak, Jodd Fairs, Talat Noi, Yaowarat',
        paragraphs: [
          'Chatuchak Weekend Market is the full stall grid on Saturday and Sunday, 09:00 to 18:00, on the market site. Weekday hours cover only parts of the grid, so do not plan a Monday loop. BEM lists MRT Kamphaeng Phet Exit 1 and Exit 2 for the weekend market, and Exit 3 for Or Tor Kor. The stall map is [Chatuchak Weekend Market](/attractions/chatuchak-weekend-market). The access page is [Chatuchak](/bangkok/chatuchak).',
          'Jodd Fairs Ratchada is the night market still open: daily 17:00 to 01:00 at 129 Ratchadaphisek Road, about 2 minutes on foot from MRT Thailand Cultural Centre. The market names Exit 4. TAT Japan says the Rama 9 branch closed at the end of June 2025. Do not ride to the old site. Hours and the other night rows are on [night markets](/thai-food/night-markets).',
          'Talat Noi is daytime shophouse lanes, not a night market. The walk is [Wang Lang and Talat Noi](/thai-food/wang-lang-and-talat-noi). Yaowarat is the night street for gold shops and food, not a gated market. The district page is [Chinatown](/bangkok/chinatown-yaowarat).',
        ],
      },
      {
        id: 'haggle',
        title: 'Where you bargain',
        bullets: [
          '**Fixed:** Siam Paragon, Siam Center, Emporium, and EmQuartier. TAT overseas offices say department stores and shops with a printed price do not bargain.',
          '**Ask:** Chatuchak, street stalls, and many small counters at MBK and Pratunam. The same TAT notes say a polite offer is normal outside those fixed shops, often about 10 to 40 percent under the first price. Smile. Do not argue.',
          '**Wholesale:** Platinum is built for quantity. A lower unit price is a volume deal, not a tourist haggle on one piece.',
          '**Do not follow a stranger** to a better shop. The shop pays the driver, and that cost is in your price.',
        ],
      },
      {
        id: 'vat',
        title: 'VAT refund for tourists',
        paragraphs: [
          'The live Revenue Department conditions page says buy from a shop with the "VAT Refund for Tourists" sign, at least 2,000 THB including VAT in that shop on that day. Show your passport and get the P.P.10, or the e-P.P.10, plus the original tax invoice, on the purchase date. Check the passport number before you leave the counter. Take the goods out of Thailand within 60 days. The purchase date counts as day one. Hotels, meals, and other services are not goods, so they do not qualify.',
          'There is no second, higher total on that conditions page. The old 5,000 THB line was the customs inspection trigger. From 1 December 2023, the Government PRD notice says customs inspection starts at 20,000 THB. Suvarnabhumi and the conditions page agree: under 20,000 THB per person you do not need a customs stamp. At 20,000 THB or more, show the goods, the P.P.10, and the original tax invoices at the customs VAT desk before you check the bag. One older disapproval page on rd.go.th still prints 5,000 THB. Use the conditions page. If you are near either number, show the goods.',
          'Luxury goods on the conditions list, at 40,000 THB or more per item, must be hand-carried and shown again at the VAT refund office after immigration. So must any other item at 100,000 THB or more. The list is jewelry, gold, watches, glasses, pens, phones, laptops, tablets, handbags, wallets, purses, and belts. Suitcases are excluded. Claim on the departure day, at an international airport, after immigration. Cash at the airport is for a refund of 30,000 THB or less. Above that, the airport page says a card. A downtown cash refund, up to 12,000 THB, still needs the airport step within 14 days or the amount can be charged back. You do not get the full VAT back. The desk takes a fee. Read the current fee on the Revenue Department site before you count the money.',
          'The refund is for a flight out of Thailand, not a land border, and not a domestic hop. The FAQ names Suvarnabhumi, Don Mueang, Chiang Mai, Phuket, Hat Yai, U-Tapao, Krabi, Samui, Surat Thani, and Mae Fah Luang Chiang Rai. A stay over 180 days, a diplomatic passport, and airline crew on duty are refused.',
        ],
      },
      {
        id: 'scams',
        title: 'Scams and fake goods',
        bullets: [
          '**Closed temple:** the Tourist Police have warned that a tuk-tuk may say the Grand Palace is closed and then drive you to a tailor or a jewelry shop. Walk to the gate. Hours are posted there.',
          '**Gems:** the U.S. Embassy says neither the Thai government nor the royal family runs a jewelry sale for tourists. A "one-day government sale" and a promise you can resell the stones at home are the scam. Pay by card only at a shop you chose yourself.',
          '**Fakes:** skip counterfeit bags, watches, and shoes at MBK and the markets. They are not a VAT refund purchase, and a stall receipt does not make them legal to import at home.',
          '**Help:** Tourist Police are on 1155. The U.S. Embassy and the UK FCDO both publish that number.',
        ],
      },
      {
        id: 'home',
        title: 'Carrying purchases home',
        bullets: [
          '**Forms:** keep every P.P.10 and tax invoice in the cabin bag. You cannot fetch them from a checked suitcase at the customs desk.',
          '**Liquids:** leaving a Thai airport, each liquid, gel, or aerosol in the cabin must be in a container of 100 ml or less, in one clear bag. A full bottle of shampoo belongs in the checked bag, or not in the bag at all. The rule is on [packing for the heat](/plan/packing-for-the-heat).',
          '**Weight:** a second bag of clothes can bust a domestic cabin limit on the way to the beach. Those limits are on [domestic flights](/plan/domestic-flights-and-baggage).',
          '**Pay:** cards work in the malls. Stalls still want cash. ATM notes are on [money and PromptPay](/plan/money-atms-and-promptpay).',
        ],
      },
    ],
    portraits: [
      { title: 'Chatuchak', href: '/attractions/chatuchak-weekend-market', photo: '/photos/bs-jj.jpg' },
      { title: 'ICONSIAM', href: '/bangkok/iconsiam-and-charoen-nakhon', photo: '/photos/bs-icon.jpg' },
      { title: 'Pratunam', href: '/bangkok/victory-monument-and-pratunam', photo: '/photos/bs-platinum.jpg' },
      { title: 'Chinatown', href: '/bangkok/chinatown-yaowarat', photo: '/photos/bs-yaowarat.jpg' },
    ],
    affiliates: [
      stay(
        'Siam stays',
        'Trip.com',
        'Sleep on the BTS if Paragon, Siam Center, MBK, and Pratunam are the shopping days.',
        stayAreaLink('siam'),
        '/photos/bs-mbk.jpg',
      ),
      stay(
        'Phrom Phong stays',
        'Trip.com',
        'Sleep here if Emporium and EmQuartier are the reason for the Bangkok nights.',
        stayAreaLink('phrom-phong'),
        '/photos/bs-emq.jpg',
      ),
    ],
    faqs: [
      {
        q: 'Where should I shop in Bangkok?',
        a: 'Siam Paragon and Siam Center for brand floors, daily 10:00 to 22:00 at BTS Siam. MBK for small shops, via the National Stadium walkway. Platinum for wholesale clothes, daily 09:00 to 20:00. Chatuchak for stalls, Saturday and Sunday 09:00 to 18:00. Jodd Fairs Ratchada if the plan is a night market.',
      },
      {
        q: 'Can you bargain in Bangkok malls?',
        a: 'Not on a printed price at Paragon, Siam Center, Emporium, or EmQuartier. At Chatuchak, street stalls, and many small MBK and Pratunam counters, a polite lower offer is normal. TAT overseas offices put that gap at about 10 to 40 percent under the first price.',
      },
      {
        q: 'How does the Thailand VAT refund work?',
        a: 'Spend at least 2,000 THB including VAT in one participating shop on one day, and get a P.P.10 that day. Take the goods out within 60 days. At 20,000 THB or more, show them to customs before check-in. Claim at the airport VAT desk after immigration, on an international flight. The desk deducts a fee.',
      },
      {
        q: 'Is the ICONSIAM boat free?',
        a: 'No. ICONSIAM Hall says the Sathorn and Si Phraya shuttles charge a fare and lists them daily from 09:00 to 23:00. The Gold Line to Charoen Nakhon is the rail way in, on a separate ticket.',
      },
      {
        q: 'Is Chatuchak open on weekdays?',
        a: 'The full market is Saturday and Sunday, 09:00 to 18:00. Weekdays open only parts of the grid. Use MRT Kamphaeng Phet Exit 1 or Exit 2. Exit 3 is Or Tor Kor.',
      },
    ],
  },
  {
    path: '/plan/land-borders',
    title: "Crossing Thailand's land borders",
    description:
      'Plan a land crossing into Thailand: Sadao and Padang Besar hours, the Nong Khai bridge, the Cambodia closure, TDAC, and the twice-a-year limit.',
    lede: "Thailand's land borders are known for the Sadao road gate into Malaysia and the Nong Khai bridge into Laos. They fit a crossing you planned, after you file TDAC and check which gates are open.",
    schema: 'Article',
    crumbs: [
      { name: 'Plan', href: '/plan' },
      { name: 'Land borders', href: '/plan/land-borders' },
    ],
    facts: [
      { label: 'Sadao', value: 'Daily 05:00 to 23:00. New post from 11 July 2026' },
      { label: 'Padang Besar', value: 'Daily 05:00 to 21:00 on the Immigration list' },
      { label: 'Nong Khai', value: 'Friendship Bridge, daily 06:00 to 22:00' },
      { label: 'Cambodia', value: 'Land crossings suspended. FCDO current 5 Dec 2026' },
    ],
    chips: ['Sadao', 'Nong Khai', 'Cambodia closed'],
    photo: '/photos/lb-sadao.jpg',
    paragraphs: [
      'File TDAC before the gate, then use a crossing that is actually open. Malaysia is the working road border. Laos is the Nong Khai bridge. Cambodia is not a land plan while the crossings are suspended.',
      'The south base is [Hat Yai and Songkhla](/plan/hat-yai-and-songkhla). Stamps, funds, and the form sit on [visas and TDAC](/plan/visas-and-tdac).',
    ],
    sections: [
      {
        id: 'malaysia',
        title: 'Malaysia: Sadao and Padang Besar',
        paragraphs: [
          'Hat Yai is the town for this border. TAT puts Hat Yai about 60 km from the Sadao immigration checkpoint. Sleep there, then ride to the gate. Do not treat the Hat Yai to Padang Besar train as the ordinary way across.',
        ],
        table: {
          headers: ['Crossing', 'Hours', 'What to know'],
          rows: [
            [
              'Sadao road, opposite Bukit Kayu Hitam',
              'Daily 05:00 to 23:00 Thai time',
              'The Interior announcement of 8 July 2026 opened a new permanent crossing between boundary markers 23/9 and 23/10 from 11 July 2026, and closed the old crossing between markers 22 and 23. A Thairath report of that announcement also prints 06:00 to 24:00 Malaysian time. Malaysia is one hour ahead.',
            ],
            [
              'Padang Besar road and rail',
              'Daily 05:00 to 21:00',
              'The Immigration Bureau checkpoint list gives one Padang Besar post, not a separate rail window. That list on immigration.go.th is dated 24 February 2020, so recheck it. The FCDO names the Hat Yai to Padang Besar train on this border.',
            ],
          ],
        },
        bullets: [
          '**UK advice, still current at 5 December 2026:** the FCDO advises against all but essential travel to Pattani Province, Yala Province, Narathiwat Province, and the districts of Chana, Thepa, Na Thawi and Saba Yoi in southern Songkhla Province.',
          '**The train line:** the same page advises against all but essential travel on the Hat Yai to Padang Besar train line that runs through these provinces, because of regular attacks in the provinces by the border with Malaysia. The page was updated 12 October 2026.',
          '**Hat Yai city:** those lines do not name Hat Yai city. They do name the train south of it. Read your own government\'s current advice. The town page is [Hat Yai and Songkhla](/plan/hat-yai-and-songkhla).',
        ],
      },
      {
        id: 'cambodia',
        title: 'Cambodia: the land gates are suspended',
        paragraphs: [
          'Do not book a land ticket into Cambodia. On the FCDO Thailand page, still current at 5 December 2026, land borders and crossings between Thailand and Cambodia remain suspended.',
        ],
        bullets: [
          '**Where:** the FCDO advises against all but essential travel to areas within 20km of the land border with Cambodia.',
          '**What the page says happened:** fighting occurred along parts of the border in July 2025, and further clashes took place in early December, involving rocket and artillery fire. Tourist sites close to the border, including the Khao Phra Wihan Preah Vihear temple, the Ta Kwai Ta Krabey temple and the Ta Muen Thom Tamone Thom temple, are closed. There are unexploded landmines in the area. The page says travel to affected border regions should be avoided.',
          '**No reopening date:** on 31 October 2026 Prime Minister Anutin Charnvirakul said he could not state when the border can reopen. Thai PBS World reported that it had been completely closed since June of the previous year, and that all seven checkpoints were shut to people and to goods.',
          '**Printed hours are not an open gate:** the Immigration list still shows Ban Khlong Luek at Aranyaprathet, opposite Poipet, daily 06:00 to 22:00, and Hat Lek in Trat daily 06:00 to 22:00. Ordinary trains 275 and 279 still leave Hua Lamphong for the Thai town of Aranyaprathet, at 05:55 and 13:05, about 4 to 5 hours on a timetable sample updated 6 January 2026. Confirm them on SRT. That ride does not continue into Cambodia.',
        ],
      },
      {
        id: 'laos',
        title: 'Laos: Nong Khai and the other bridges',
        paragraphs: [
          'The main crossing from Bangkok is the First Thai-Lao Friendship Bridge at Nong Khai, toward Vientiane. The Immigration list prints that checkpoint daily from 06:00 to 22:00. The list is the 24 February 2020 page, so recheck it before you ride.',
        ],
        table: {
          headers: ['Train', '2026 timetable sample', 'Border note'],
          rows: [
            [
              'Special Express 25',
              '20:25 from Krung Thep Aphiwat, scheduled 06:25 at Nong Khai, 10 hours',
              'The scheduled arrival sits inside the 06:00 to 22:00 window. A late train can still miss a same-morning plan. Confirm the set on SRT.',
            ],
            [
              'Express 75',
              '08:45 from Krung Thep Aphiwat, scheduled 17:30 at Nong Khai, 8 hours 45 minutes',
              'Daylight. The bridge checkpoint is a separate stop from Nong Khai station.',
            ],
          ],
        },
        bullets: [
          '**Laos rules:** the FCDO says not all land border crossings into Laos are open to foreign nationals. Even if the crossing is open, you may need a visa for Laos in advance. Check Laos entry rules before you leave the Thai side.',
          '**Other bridges on the same list:** the Second Friendship Bridge at Mukdahan, daily 06:00 to 22:00. The Third Friendship Bridge at Nakhon Phanom, daily 06:00 to 22:00. Chong Mek in Ubon Ratchathani, daily 06:00 to 20:00. Confirm the bus on the day.',
          '**After the stamp:** if you sleep on the Thai side, the dish map is [Nong Khai food](/thai-food/nong-khai). Train types for the rest of the country are on [trains and ferries](/plan/trains-and-ferries).',
        ],
      },
      {
        id: 'tdac',
        title: 'TDAC and the land-border limit',
        paragraphs: [
          'A land arrival is still an entry. The TDAC manual says every foreigner entering by land, air, or sea must submit a card, within 3 days of arrival including the arrival date, at tdac.immigration.go.th. One card covers one entry. It is not a visa.',
        ],
        bullets: [
          '**Who files:** all non-Thai nationals, including children. File a new card every time you enter. Never pay a third-party site.',
          '**30-day exemption:** from 15 September 2026, TAT says passport holders from 60 countries and territories, including the UK and the US, can be visa-exempt for tourism for up to 30 days. At land checkpoints, that exemption may generally be used no more than twice per calendar year. The limit does not apply to nationals of Malaysia, Brunei Darussalam, Indonesia and Singapore, or to other nationalities the Minister designates.',
          '**Air:** the UK FCDO entry page says this two-entry restriction does not generally apply to arrivals by air. The officer can still refuse a traveller who does not look like a genuine visitor.',
          '**15 days:** TAT says Seychelles and Mauritius get 15 days, also generally twice per calendar year at a land checkpoint, unless the Minister designates otherwise.',
          '**Funds, British passports:** the FCDO says you may be asked for at least 10,000 THB per person or 20,000 THB per family, plus onward or return travel. The wider check, including figures other embassies print, is [visas and TDAC](/plan/visas-and-tdac).',
          '**Passport:** for a British citizen passport, the FCDO says the expiry date must be at least 6 months after you arrive, with at least 1 blank page.',
        ],
      },
      {
        id: 'cautions',
        title: 'Visa runs and scams',
        bullets: [
          '**The twice-a-year cap:** a same-day exit and return is still an entry. A desk that promises unlimited visa-exempt land stamps is selling a rule TAT does not print, except for Malaysia, Brunei, Indonesia and Singapore passports.',
          '**Poipet:** there is no Cambodia visa run while the crossings remain suspended. Do not pay for a van that claims the gate is open.',
          '**The form:** use tdac.immigration.go.th only. A site that charges a fee to file the card is not the Immigration form.',
          '**Overstay:** the FCDO says an overstay is fined 500 THB a day, up to 20,000 THB. It can also mean detention, deportation at your own expense, or a ban on re-entry for up to 10 years.',
          '**Your advice:** the FCDO lines above are the UK page. Read the advice for the passport you carry. The officer at the counter still decides.',
        ],
      },
    ],
    portraits: [
      { title: 'Visas and TDAC', href: '/plan/visas-and-tdac', photo: '/photos/lb-stamp.jpg' },
      { title: 'Hat Yai and Songkhla', href: '/plan/hat-yai-and-songkhla', photo: '/photos/lb-hatyai-b.jpg' },
      { title: 'Trains and ferries', href: '/plan/trains-and-ferries', photo: '/photos/lb-padang.jpg' },
      { title: 'Nong Khai food', href: '/thai-food/nong-khai', photo: '/photos/lb-bridge.jpg' },
    ],
    affiliates: [
      stay(
        'Hat Yai before Sadao',
        'Trip.com',
        'Sleep in town, then ride to the checkpoint. TAT puts Hat Yai about 60 km from that gate.',
        stayLink('hat-yai'),
        '/photos/lb-hatyai.jpg',
      ),
      trains(
        'Bangkok to Hat Yai',
        'Trip.com',
        'Overnight from Krung Thep Aphiwat. This ticket ends at Hat Yai. It is not the Padang Besar line the FCDO names.',
        trainLink('Bangkok', 'Hat Yai'),
        '/photos/lb-ktw.jpg',
      ),
      klook(
        'Nong Khai tours',
        'Klook',
        'A booked outing if you sleep on the Thai side of the bridge. This is not a border stamp and not a Laos visa.',
        klookTours('Nong Khai tours'),
        '/photos/lb-nongkhai.jpg',
      ),
    ],
    faqs: [
      {
        q: 'Do you need TDAC at a Thai land border?',
        a: 'Yes. The Immigration manual says all foreigners entering by land, air, or sea must submit TDAC within 3 days of arrival, including the arrival date, at tdac.immigration.go.th. One card is one entry. It is not a visa.',
      },
      {
        q: 'How many times can you enter Thailand by land without a visa?',
        a: 'For the 30-day tourism exemption, TAT says generally no more than twice per calendar year at a land checkpoint. That limit does not apply to Malaysia, Brunei, Indonesia and Singapore, or to other nationalities the Minister designates. The UK FCDO says the limit does not generally apply to arrivals by air.',
      },
      {
        q: 'Is the Thailand-Cambodia land border open?',
        a: 'No. The FCDO page, still current at 5 December 2026, says land borders and crossings remain suspended, and advises against all but essential travel to areas within 20km of that border. On 31 October 2026 the Thai prime minister said he could not state a reopening date.',
      },
      {
        q: 'Can you take the train from Hat Yai to Padang Besar?',
        a: 'The FCDO advises against all but essential travel on the Hat Yai to Padang Besar train line that runs through Pattani, Yala, Narathiwat, and the districts of Chana, Thepa, Na Thawi and Saba Yoi. The road gates are Sadao, daily 05:00 to 23:00, and Padang Besar, daily 05:00 to 21:00 on the Immigration list.',
      },
      {
        q: 'How do you get from Bangkok to the Laos border?',
        a: 'Special Express 25 is scheduled from Krung Thep Aphiwat at 20:25, into Nong Khai at 06:25, 10 hours, in a January 2026 timetable sample. Express 75 leaves at 08:45 and is scheduled at 17:30. The Friendship Bridge checkpoint is listed daily 06:00 to 22:00. Confirm the train on SRT.',
      },
    ],
  },
  {
    path: '/get-there/singapore-to-phuket',
    title: 'Singapore to Phuket',
    description:
      'Fly Singapore to Phuket nonstop in about 1 hour 45 minutes to 2 hours 5 minutes on Singapore Airlines, or about 2 hours on Scoot, then a priced HKT car.',
    lede: 'Singapore to Phuket is known for a short nonstop from Changi, and it fits a weekend if you already live in Singapore. Singapore Airlines puts the flight at about 1 hour 45 minutes to 2 hours 5 minutes. Phuket is one hour behind Singapore.',
    schema: 'Article',
    crumbs: [
      { name: 'Get there', href: '/get-there' },
      { name: 'Singapore to Phuket', href: '/get-there/singapore-to-phuket' },
    ],
    facts: [
      { label: 'Singapore Airlines', value: 'Nonstop, about 1h 45m to 2h 5m' },
      { label: 'Scoot', value: 'Nonstop, about 2 hours, Changi Terminal 1' },
      { label: 'Clock', value: 'Phuket is 1 hour behind Singapore' },
      { label: 'Sedan board', value: 'Patong 800, Kata and Karon 1,000, town 650 THB' },
    ],
    chips: ['Changi to HKT', 'Smart Bus 100 THB', 'Priced car'],
    photo: '/photos/phuket-airport.jpg',
    paragraphs: [
      'Singapore Airlines flies this nonstop from Changi several times a day on the Boeing 737-8 MAX, in Business or Economy, and publishes about 1 hour 45 minutes to 2 hours 5 minutes. Scoot also sells the nonstop from Changi Terminal 1 and says the hop usually takes about 2 hours. Scoot check-in opens 3 hours before departure and closes 60 minutes before. File the [Thailand Digital Arrival Card](/plan/visas-and-tdac) before you fly, and read that page for the visa rule on your passport.',
      'You land at Phuket International Airport in the north. Immigration is in the terminal. The beach is a separate ride. The [Smart Bus](/phuket/getting-around) is 100 THB and calls at Patong, Karon, and Kata. It does not serve Phuket Town. The airport limousine listing prints 800 THB to Patong, 1,000 THB to Kata, and 650 THB to enter the city. The concession board groups Kata and Karon at 1,000 THB for a sedan of up to 3 people, and Phuket Town at 650 THB.',
    ],
    sections: [
      {
        id: 'ways',
        title: 'Flight, bus, and the car board',
        table: {
          headers: ['Mode', 'Time', 'Fare'],
          rows: [
            ['Singapore Airlines nonstop', 'About 1h 45m to 2h 5m', 'On the ticket. Allowance is on the e-ticket'],
            ['Scoot nonstop', 'About 2 hours from Terminal 1', 'On the ticket. Counters close 60 minutes before'],
            ['Smart Bus', 'Desk listed until 23:30', '100 THB to Patong, Karon, and Kata'],
            ['Sedan to Patong', 'Car, up to 3 people', '800 THB'],
            ['Sedan to Kata or Karon', 'Same zone on the concession board', '1,000 THB'],
            ['Sedan to Phuket Town', 'Listed as enter the city', '650 THB'],
          ],
        },
      },
      {
        id: 'after',
        title: 'Where the car should stop',
        bullets: [
          '**Patong:** 800 THB sedan. A Fortuner on the same board is 1,200 THB and only 07:00 to 18:00. Sleep here only if [Bangla](/phuket/patong) is the night.',
          '**Kata and Karon:** 1,000 THB sedan, 1,400 THB Fortuner in that daytime window. The swim bases are on [Kata and Karon](/phuket/kata-and-karon).',
          '**Phuket Town:** 650 THB sedan, 900 THB Fortuner. Use it for [Old Town](/phuket/old-town) or a mall afternoon, not as the default beach hotel.',
          '**Nai Yang:** the same board lists 400 THB if you sleep beside the airport. See [Nai Yang and Mai Khao](/phuket/nai-yang-and-mai-khao).',
          '**Desks:** domestic Exit 1 and international Exit 2. The airport listing shows that limousine desk closing at midnight. Ride-hailing apps quote before you sit if the desk is shut.',
        ],
      },
      {
        id: 'other',
        title: 'When the nonstop is the wrong plan',
        bullets: [
          '**A Bangkok connection:** use it when the Changi nonstop does not fit the day, then follow [Bangkok to Phuket](/get-there/bangkok-to-phuket). It is a longer day.',
          '**No direct train or ferry:** Singapore to Phuket has neither. A road through Malaysia is a different trip.',
          '**No same-day boat:** do not ride to [Phi Phi](/get-there/phuket-to-krabi-phi-phi) the afternoon you land. Sleep on Phuket first.',
          '**First nights:** name the beach on [where to stay](/phuket/where-to-stay). Malls and the Sunday street are on [Phuket shopping](/phuket/shopping).',
        ],
      },
    ],
    portraits: [
      { title: 'Phuket', href: '/phuket', photo: '/photos/phuket.jpg' },
      { title: 'Getting around', href: '/phuket/getting-around', photo: '/photos/kata-and-karon.jpg' },
      { title: 'Patong', href: '/phuket/patong', photo: '/photos/patong-night.jpg' },
      { title: 'Phuket shopping', href: '/phuket/shopping', photo: '/photos/central-phuket.jpg' },
    ],
    affiliates: [
      transfer(
        'HKT airport cars',
        'Trip.com',
        'Book the beach by name if you land after the bus desk shuts.',
        transferLink('HKT'),
        '/photos/ferry-gulf.jpg',
      ),
      stay(
        'Patong first night',
        'Bangla only',
        'Use this search if the strip is the stay, not the default swim week.',
        stayAreaLink('patong'),
        '/photos/rawai-and-nai-harn.jpg',
      ),
      stay(
        'Kata first night',
        'West-coast swim',
        'Kata is the usual first pin when the flight lands and you still want a beach walk.',
        stayAreaLink('kata'),
        '/photos/kamala-and-surin.jpg',
      ),
    ],
    faqs: [
      {
        q: 'How long is the flight from Singapore to Phuket?',
        a: 'Singapore Airlines publishes about 1 hour 45 minutes to 2 hours 5 minutes, with several nonstops a day. Scoot says the nonstop usually takes about 2 hours and leaves Changi Terminal 1. Phuket is one hour behind Singapore all year.',
      },
      {
        q: 'How do you get from Phuket airport to Kata, Karon, Patong, or Phuket Town?',
        a: 'The Smart Bus is 100 THB and stops at Patong, Karon, and Kata. It does not go to Phuket Town. A sedan on the airport board is 800 THB to Patong, 1,000 THB to Kata and Karon, and 650 THB into town. Those car fares are per vehicle, not per person.',
      },
      {
        q: 'Is there a train or ferry from Singapore to Phuket?',
        a: 'No. The practical path is the nonstop, or a longer air connection such as Bangkok then the domestic hop. Do not plan a same-day boat to Phi Phi after you land.',
      },
    ],
  },
];
