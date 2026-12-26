import { row, type ScheduleDay } from './types';

/** May 7 to May 28, one entry per day. */
export const SE_ASIA_SCHEDULE: ScheduleDay[] = [
  {
    stop: null,
    night: 'On the plane',
    rows: [
      row('TBD', '', 'flight', 'Fly Toronto to Hanoi, 1 stop', 'Toronto Pearson (YYZ)', 'book', 1750, 'Price covers both long flights. About 24-30h via Doha, Taipei, Hong Kong or Seoul'),
    ],
  },
  {
    stop: 'hanoi',
    night: 'Hanoi Old Quarter',
    rows: [
      row('Evening', '', 'flight', 'Land in Hanoi', 'Noi Bai Airport (HAN)', 'confirm', undefined, 'Have the e-visa printed'),
      row('+1h', '', 'travel', 'Airport car to the Old Quarter', 'Noi Bai to Old Quarter, ~45 min', 'book', 12),
      row('8:00 PM', '10:00 PM', 'food', 'Bun cha and 50-cent fresh beer', 'Bun Cha Huong Lien, then Ta Hien corner', 'walkin', undefined, 'Bun cha is pork. Cha ca (turmeric fish) is the swap'),
      row('10:00 PM', '11:00 PM', 'rest', 'Foot massage, then bed', 'Old Quarter', 'walkin', 10),
    ],
  },
  {
    stop: 'hagiang',
    night: 'Hostel in Hà Giang city',
    rows: [
      row('9:00 AM', '1:00 PM', 'activity', 'Street-food tour on the back of a motorbike', 'Pickup at the hostel', 'book', 45, 'Tell them who does not eat pork. This is lunch too'),
      row('1:30 PM', '2:30 PM', 'food', 'Egg coffee', 'Cafe Giang, 39 Nguyen Huu Huan', 'walkin'),
      row('3:30 PM', '9:30 PM', 'travel', 'Limousine van to Hà Giang, ~6h with a dinner stop', 'Old Quarter to Hà Giang city', 'book', 20, 'One operator lists a 3:30 PM van. Confirm for May'),
    ],
  },
  {
    stop: 'hagiang',
    night: 'Homestay near Yên Minh or Đồng Văn',
    rows: [
      row('8:00 AM', '9:00 AM', 'activity', 'Meet the riders, gear up, sort the border permit', 'Tour office, Hà Giang city', 'book', 285, 'Price covers all 3 days: riders, homestays, most meals and permit'),
      row('9:00 AM', '12:00 PM', 'travel', 'Ride: Bắc Sum Pass and Heaven\'s Gate', 'Hà Giang to Yên Minh', 'included'),
      row('12:00 PM', '1:00 PM', 'food', 'Lunch in a market town', 'Yên Minh', 'included'),
      row('1:00 PM', '5:00 PM', 'travel', 'Ride: Thẩm Mã hairpins and the stone plateau', 'Đồng Văn Karst Plateau', 'included', undefined, 'Heavy rain: switch to a jeep'),
      row('7:00 PM', 'late', 'food', 'Family dinner and corn wine', 'Homestay', 'included'),
    ],
  },
  {
    stop: 'hagiang',
    night: 'Homestay in Du Già',
    rows: [
      row('8:00 AM', '9:00 AM', 'travel', 'Ride to Mã Pí Lèng Pass', 'Đồng Văn to the pass', 'included'),
      row('9:00 AM', '11:00 AM', 'activity', 'Walk the old cliff path, 1,000 m above the river', 'Mã Pí Lèng', 'included', undefined, 'Shoes with grip'),
      row('11:30 AM', '1:00 PM', 'activity', 'Boat through the Tu Sản canyon', 'Nho Quế River', 'included', undefined, 'Check that the boat ticket is in the tour price'),
      row('2:00 PM', '5:30 PM', 'travel', 'Ride through Mèo Vạc to Du Già', 'Mèo Vạc to Du Già', 'included'),
      row('6:00 PM', '9:00 PM', 'rest', 'Herbal bath and dinner', 'Homestay', 'included'),
    ],
  },
  {
    stop: 'hagiang',
    night: 'Hostel in Hanoi',
    rows: [
      row('8:00 AM', '9:30 AM', 'activity', 'Swim at the village waterfall', 'Du Già', 'included'),
      row('10:00 AM', '2:00 PM', 'travel', 'Last ride back, lunch on the way', 'Du Già to Hà Giang city', 'included'),
      row('3:00 PM', '9:30 PM', 'travel', 'Van back to Hanoi, ~6h', 'Hà Giang to Old Quarter', 'book', 20),
    ],
  },
  {
    stop: 'lanha',
    night: 'Boat cabin in Lan Hạ Bay',
    rows: [
      row('8:00 AM', '11:30 AM', 'travel', 'Cruise shuttle to the pier, 2h 30m-3h 30m', 'Hanoi to Hai Phong or Cát Bà', 'book', 30, 'Piers differ by boat, so check which one is ours'),
      row('12:00 PM', '1:30 PM', 'food', 'Board, welcome drink, long seafood lunch', 'On the boat', 'included', undefined, 'Ask ahead for fish with scales or vegetarian'),
      row('2:30 PM', '5:00 PM', 'activity', 'Kayak into sea caves, swim, jump off the top deck', 'Lan Hạ Bay', 'book', 195, 'Price is the full cruise with meals and kayaks'),
      row('6:00 PM', 'late', 'rest', 'Sunset, dinner, squid fishing off the back', 'At anchor', 'included'),
    ],
  },
  {
    stop: 'lanha',
    night: 'Hotel in Cát Bà town',
    rows: [
      row('7:00 AM', '11:00 AM', 'activity', 'Sunrise coffee, last swim, brunch', 'On the boat', 'included'),
      row('12:00 PM', '', 'travel', 'Get off at Cát Bà instead of going back to Hanoi', 'Cát Bà island', 'confirm', undefined, 'Ask when booking. Most guests go back to Hanoi'),
      row('1:30 PM', '6:00 PM', 'activity', 'Deep-water soloing with a guide', 'Limestone walls off Cát Bà', 'book', 80, 'Start time depends on the tide. Rain plan: roped climbing in Butterfly Valley'),
      row('7:30 PM', '9:00 PM', 'food', 'Whole grilled fish', 'Floating restaurants off Cát Bà town', 'walkin'),
    ],
  },
  {
    stop: 'hoian',
    night: 'Homestay in Hội An',
    rows: [
      row('Morning', '', 'travel', 'Ferry and car to Hai Phong airport, allow 2h', 'Cát Bà to Cat Bi Airport (HPH)', 'book'),
      row('Midday', '', 'flight', 'Fly to Da Nang, 1h 20m', 'HPH to DAD', 'book', 85, 'About 2-3 flights a day. Avoid the 7:55 AM one'),
      row('+1h', '', 'travel', 'Car to Hội An, ~45 min', 'Da Nang Airport to Hội An', 'book'),
      row('4:00 PM', '5:30 PM', 'activity', 'Make a silk lantern, then get measured by a tailor', 'Hội An old town', 'book', 15, 'Tailors need about 2 days, so go today'),
      row('6:30 PM', '9:00 PM', 'food', 'Cao lau, white rose dumplings, lantern boats', 'Old town and the river', 'walkin', undefined, 'Pork and shrimp. Com Ga Ba Buoi chicken rice is the safe one'),
    ],
  },
  {
    stop: 'hoian',
    night: 'Homestay in Hội An',
    rows: [
      row('8:00 AM', '1:00 PM', 'rest', 'Beach morning', 'An Bàng beach, 15 min by bike', 'free'),
      row('1:00 PM', '2:00 PM', 'food', 'Grilled fish on the sand', 'An Bàng beach shacks', 'walkin'),
      row('3:00 PM', '8:00 PM', 'activity', 'Market run, basket boat and cooking class', 'Cẩm Thanh coconut village', 'book', 45, 'We eat what we cook for dinner. Ask for no pork or shrimp'),
    ],
  },
  {
    stop: 'hoian',
    night: 'Homestay in Hội An',
    rows: [
      row('8:00 AM', '12:00 PM', 'travel', 'Ride pillion over Hải Vân Pass', 'Hội An to the pass, via Da Nang', 'book', 50),
      row('1:00 PM', '4:30 PM', 'activity', 'Zipline and jungle rafting', 'Hòa Phú Thành', 'book', 40, 'Confirm the last raft time'),
      row('6:00 PM', '7:00 PM', 'activity', 'Last fitting, pick up clothes', 'Tailor in the old town', 'walkin'),
      row('7:30 PM', '9:00 PM', 'food', 'Banh mi showdown', 'Banh Mi Phuong vs. Madam Khanh', 'walkin', undefined, 'Both do egg and veggie versions'),
    ],
  },
  {
    stop: 'kanchanaburi',
    night: 'Hostel in Bangkok',
    rows: [
      row('7:45 AM', '8:30 AM', 'travel', 'Car to Da Nang airport', 'Hội An to DAD', 'book'),
      row('10:45 AM', '12:40 PM', 'flight', 'Fly to Bangkok', 'DAD to Suvarnabhumi (BKK)', 'book', 150, 'Times are Thai Airways TG559. Budget airlines also fly it. Fill in the Thai arrival card online first'),
      row('4:00 PM', '6:00 PM', 'activity', 'Muay Thai class', 'Bangkok gym', 'book', 25),
      row('7:30 PM', '10:00 PM', 'food', 'Chinatown food crawl', 'Yaowarat Road', 'walkin', undefined, 'Yellow "jay" flags mark vegan stalls'),
    ],
  },
  {
    stop: 'kanchanaburi',
    night: 'Raft house on the River Kwai',
    rows: [
      row('6:00 AM', '9:15 AM', 'travel', 'Private van to Erawan, ~3h', 'Bangkok to Erawan National Park', 'book', 35, 'Early on purpose, to beat the heat and the crowds'),
      row('9:15 AM', '1:30 PM', 'activity', 'Climb and swim all seven tiers', 'Erawan Falls', 'walkin', 12, 'Opens 8:00 AM. Rangers clear the top from about 3:00 PM. Check for closures'),
      row('1:30 PM', '2:30 PM', 'food', 'Som tam and grilled chicken', 'Stalls by the park gate', 'walkin'),
      row('2:30 PM', '4:30 PM', 'travel', 'Van and longtail boat to the raft house', 'Up the River Kwai', 'book', undefined, 'Confirm the last boat'),
      row('5:00 PM', 'late', 'rest', 'Float, dinner, lanterns', 'Raft house', 'included'),
    ],
  },
  {
    stop: 'kanchanaburi',
    night: 'Raft house on the River Kwai',
    rows: [
      row('Morning', '', 'rest', 'Jump in upstream, float past the room, repeat', 'River Kwai', 'free'),
      row('Afternoon', '', 'activity', 'Kayak or bamboo raft, if anyone wants to move', 'Raft house', 'walkin', 13),
      row('Evening', '', 'food', 'River fish and jungle curry', 'Raft-house kitchen', 'included', undefined, 'Vesak holiday, so no alcohol sales in Thailand today'),
    ],
  },
  {
    stop: 'rinjani',
    night: 'Hotel near Bali airport',
    rows: [
      row('8:00 AM', '12:30 PM', 'travel', 'Boat and van to Bangkok airport, 3h or more', 'River Kwai to BKK or DMK', 'book', 20, 'Check which Bangkok airport the flight uses'),
      row('Afternoon', 'Evening', 'flight', 'Fly to Bali, 4h 30m', 'Bangkok to Denpasar (DPS)', 'book', 230, 'Book a flight after 3:00 PM. Bali is 1h ahead'),
      row('Night', '', 'food', 'Late warung dinner, early bed', 'Near the airport', 'walkin'),
    ],
  },
  {
    stop: 'rinjani',
    night: 'Guesthouse in Senaru',
    rows: [
      row('Morning', '', 'flight', 'Fly to Lombok, 45 min', 'DPS to LOP', 'book', 65),
      row('+1h', '', 'travel', 'Drive to Senaru, ~3h', 'Lombok Airport to Senaru', 'book', 30, 'The trek operator can usually arrange this'),
      row('3:00 PM', '5:30 PM', 'activity', 'Walk to Tiu Kelep waterfall', 'Senaru', 'walkin', 10, 'Wear shoes that can get wet'),
      row('6:30 PM', '8:00 PM', 'food', 'Ayam taliwang, trek briefing, sleep', 'Senaru', 'walkin'),
    ],
  },
  {
    stop: 'rinjani',
    night: 'Tent on the crater rim, 2,641 m',
    rows: [
      row('7:00 AM', '8:00 AM', 'activity', 'Breakfast, register, meet the porters', 'Rinjani Trek Centre, Senaru (600 m)', 'book', 300, 'Price covers guide, porters, tents, food, park fees and insurance'),
      row('8:00 AM', '3:00 PM', 'activity', 'Climb through jungle to the rim, 11 km and 2,000 m up', 'Senaru to the crater rim', 'included', undefined, 'About 6h of walking plus lunch. If the park shuts, go straight to Gili Air'),
      row('6:00 PM', '8:00 PM', 'rest', 'Sunset over Bali, curry, stars', 'Crater rim', 'included', undefined, 'Close to 8C and windy at night'),
    ],
  },
  {
    stop: 'giliair',
    night: 'Bungalow on Gili Air',
    rows: [
      row('5:30 AM', '7:30 AM', 'activity', 'Sunrise over the crater lake, breakfast', 'Crater rim', 'included'),
      row('7:30 AM', '1:00 PM', 'activity', 'Walk back down, ~5h', 'Rim to Senaru', 'included'),
      row('2:00 PM', '4:00 PM', 'travel', 'Van to Bangsal, ~2h', 'Senaru to Bangsal harbour', 'book', 15),
      row('4:30 PM', '5:00 PM', 'travel', 'Short boat to Gili Air', 'Bangsal to Gili Air', 'walkin', 5, 'Public boats stop late in the day. A private one is the backup'),
      row('Evening', '', 'food', 'Grilled fish on the beach', 'East-side beach grills', 'walkin'),
    ],
  },
  {
    stop: 'giliair',
    night: 'Bungalow on Gili Air',
    rows: [
      row('9:00 AM', '12:00 PM', 'activity', 'Snorkel with turtles, or a freediving intro', 'Off Gili Air', 'book', 35, 'Freediving is the splurge and costs more'),
      row('Afternoon', '', 'rest', 'Massage and a beanbag', 'West-side beach', 'walkin', 25),
      row('6:00 PM', '9:00 PM', 'food', 'Sunset behind Mount Agung, dinner', 'Gili Air', 'walkin'),
    ],
  },
  {
    stop: 'uluwatu',
    night: 'Guesthouse in Uluwatu',
    rows: [
      row('Morning', '', 'travel', 'Fast boat to Bali, about 2h', 'Gili Air to Padang Bai', 'book', 45, 'Book the first boat. Delays are common'),
      row('1:00 PM', '3:00 PM', 'activity', 'Make a silver ring', 'Celuk, on the drive south', 'book', 60, 'If the boat is late, move this to Thursday morning'),
      row('3:00 PM', '5:00 PM', 'travel', 'Drive to Uluwatu, traffic permitting', 'Celuk to the Bukit', 'book'),
      row('6:00 PM', '7:00 PM', 'activity', 'Kecak fire dance', 'Uluwatu Temple', 'book', 15, 'There is also a 7:00 PM show. Temple entry is separate'),
      row('8:00 PM', '', 'food', 'Dinner above the surf', 'Single Fin', 'walkin'),
    ],
  },
  {
    stop: 'uluwatu',
    night: 'Guesthouse in Uluwatu',
    rows: [
      row('8:00 AM', '10:30 AM', 'activity', 'Surf lesson', 'Baby Padang or Jimbaran', 'book', 35, 'Exact time depends on the tide'),
      row('11:00 AM', '5:00 PM', 'rest', 'Brunch, then the last beach day', 'Suka Espresso, then Padang Padang', 'free'),
      row('6:00 PM', '9:00 PM', 'food', 'Final dinner with feet in the sand', 'Menega Cafe, Jimbaran', 'book', undefined, 'Order the snapper'),
    ],
  },
  {
    stop: 'uluwatu',
    night: 'On the plane, or home',
    rows: [
      row('Morning', '', 'rest', 'Pool, pack, gifts', 'Uluwatu', 'free'),
      row('3h before', '', 'travel', 'Car to the airport, 40 min or more', 'Uluwatu to DPS', 'book'),
      row('Evening', '', 'flight', 'Fly Bali to Toronto, 1 stop, 21-26h', 'DPS to YYZ', 'book', undefined, 'In the May 7 price. Lands Friday night or Saturday'),
    ],
  },
];
