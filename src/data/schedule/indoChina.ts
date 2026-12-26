import { row, type ScheduleDay } from './types';

/** May 7 to May 28, one entry per day. */
export const INDO_CHINA_SCHEDULE: ScheduleDay[] = [
  {
    stop: null,
    night: 'On the plane',
    rows: [
      row('TBD', '', 'flight', 'Fly Toronto to Bali via Hong Kong', 'Toronto Pearson (YYZ)', 'book', 1980, 'Cathay Pacific, both long flights. Korean Air is about CA$1,820'),
    ],
  },
  {
    stop: 'java',
    night: 'Guesthouse in Uluwatu',
    rows: [
      row('3:20 PM', '4:30 PM', 'flight', 'Land in Bali, visa and customs', 'Denpasar (DPS)', 'book', undefined, 'Buy the e-VOA and Bali levy online first'),
      row('4:30 PM', '6:00 PM', 'travel', 'Car to Uluwatu, about an hour in traffic', 'Airport to Uluwatu', 'book'),
      row('7:00 PM', '8:00 PM', 'activity', 'Kecak fire dance', 'Uluwatu Temple', 'book', 15, 'The 6:00 PM show has the sunset but is a gamble after landing'),
      row('8:30 PM', '', 'food', 'Grilled snapper on the beach', 'Menega Cafe, Jimbaran', 'walkin'),
    ],
  },
  {
    stop: 'java',
    night: 'Guesthouse in Banyuwangi (alarm at midnight)',
    rows: [
      row('7:00 AM', '1:00 PM', 'travel', 'Private driver across Bali, 5-6h with lunch', 'Uluwatu to Gilimanuk', 'book', 165, 'Price is the driver for all of East Java'),
      row('1:00 PM', '3:00 PM', 'travel', 'Car ferry to Java, 1h plus the queue', 'Gilimanuk to Ketapang', 'walkin', 5, 'Java is 1h behind Bali. Reviews mention long waits'),
      row('Afternoon', '', 'activity', 'Quick health check for the Ijen permit', 'Banyuwangi clinic', 'book', 5, 'Required to climb'),
      row('5:30 PM', '6:30 PM', 'food', 'Sego tempong, then straight to bed', 'Banyuwangi', 'walkin', undefined, 'Ask for the sambal without shrimp paste'),
    ],
  },
  {
    stop: 'java',
    night: 'Lodge on the Bromo rim',
    rows: [
      row('12:00 AM', '1:30 AM', 'travel', 'Jeep to the trailhead', 'Banyuwangi to Paltuding', 'included'),
      row('2:00 AM', '7:30 AM', 'activity', 'Climb by headlamp, blue fire, sunrise over the acid lake', 'Kawah Ijen, 3 km each way', 'book', 45, 'Guide and gas mask. Blue fire is not guaranteed. If the crater shuts: coffee roasting in Kemiren'),
      row('9:00 AM', '4:00 PM', 'travel', 'Shower, breakfast, then sleep in the car', 'Banyuwangi to Bromo, 6-7h', 'included'),
      row('6:00 PM', '7:00 PM', 'food', 'Bakso and an early night', 'Cemoro Lawang', 'walkin', undefined, 'It is 6-10C up here'),
    ],
  },
  {
    stop: 'ubud',
    night: 'Pool villa near Ubud',
    rows: [
      row('3:00 AM', '6:00 AM', 'activity', 'Jeep to the sunrise viewpoint', 'Penanjakan, above Bromo', 'book', 35),
      row('6:30 AM', '8:30 AM', 'activity', 'Cross the Sea of Sand, climb to the crater rim', 'Mount Bromo', 'included'),
      row('9:30 AM', '1:00 PM', 'travel', 'Drive to Surabaya airport, 3h or more', 'Bromo to Juanda (SUB)', 'included'),
      row('Afternoon', '', 'flight', 'Fly to Bali, 1h', 'SUB to DPS', 'book', 85, 'Book after 3:00 PM to be safe'),
      row('Evening', '', 'travel', 'Van to the villa, ~1h 30m', 'Airport to Ubud', 'book'),
    ],
  },
  {
    stop: 'ubud',
    night: 'Pool villa near Ubud',
    rows: [
      row('7:00 AM', '9:00 AM', 'travel', 'Pickup and drive north', 'Ubud to Gitgit', 'included'),
      row('9:00 AM', '2:00 PM', 'activity', 'Canyoning: abseil, slide and jump', 'Jungle canyon near Gitgit', 'book', 145, 'Lunch and transfers in the price. Rain plan: hot springs at Mount Batur'),
      row('4:00 PM', '7:00 PM', 'rest', 'Pool, massage', 'The villa', 'free'),
      row('7:30 PM', '9:30 PM', 'food', 'Plant-based tasting menu', 'Moksa, Ubud', 'book', undefined, 'Vegan, so easy for everyone'),
    ],
  },
  {
    stop: 'ubud',
    night: 'Pool villa near Ubud',
    rows: [
      row('9:30 AM', '12:00 PM', 'activity', 'Make a silver ring', 'Workshop in Ubud or Celuk', 'book', 60),
      row('12:30 PM', '1:30 PM', 'food', 'Chicken nasi campur', 'Nasi Ayam Kedewatan Ibu Mangku', 'walkin'),
      row('3:00 PM', '8:00 PM', 'activity', 'Market run and Balinese cooking class', 'Family compound near Ubud', 'book', 55, 'Dinner is what we cook. Ask for no shrimp paste'),
    ],
  },
  {
    stop: 'nusa',
    night: 'Bungalow on Nusa Lembongan',
    rows: [
      row('8:00 AM', '9:30 AM', 'activity', 'Water purification in the spring pools', 'Tirta Empul, 30 min from Ubud', 'walkin', 7, 'Bring a towel and dry clothes'),
      row('10:00 AM', '11:30 AM', 'travel', 'Car to the harbour', 'Tirta Empul to Sanur', 'book'),
      row('12:30 PM', '1:15 PM', 'travel', 'Fast boat, 30-45 min', 'Sanur to Lembongan', 'book', 32),
      row('Afternoon', '', 'rest', 'Swim, then sunset', "Sandy Bay and Devil's Tear", 'free'),
    ],
  },
  {
    stop: 'nusa',
    night: 'Bungalow on Nusa Lembongan',
    rows: [
      row('7:00 AM', '11:30 AM', 'activity', 'Snorkel with manta rays, then drift the reef wall', 'Manta Bay and north Penida', 'book', 45, 'Sightings run 50-70%. If the swell is up, try again Sunday or Monday'),
      row('Afternoon', '', 'rest', 'Hammock', 'Jungutbatu beach', 'free'),
      row('6:30 PM', '', 'food', 'Ikan bakar on the beach', 'Jungutbatu warungs', 'walkin', undefined, 'Snapper or tuna, not prawns'),
    ],
  },
  {
    stop: 'nusa',
    night: 'Bungalow on Nusa Lembongan',
    rows: [
      row('7:30 AM', '8:30 AM', 'travel', 'Boat to Penida, meet the driver', 'Lembongan to Toyapakeh', 'book', 40, 'Price covers the boat, car and driver for the day'),
      row('9:00 AM', '12:00 PM', 'activity', 'Scramble down the T-Rex ridge and swim', 'Kelingking Beach', 'walkin', 3, '45 min back up. Stay out of the water if the waves are big'),
      row('1:30 PM', '4:00 PM', 'activity', 'Cliff staircase to the sand', 'Diamond Beach', 'walkin', 2),
      row('5:00 PM', '', 'travel', 'Boat back', 'Penida to Lembongan', 'included'),
    ],
  },
  {
    stop: 'nusa',
    night: 'Bungalow on Nusa Lembongan',
    rows: [
      row('Morning', '', 'activity', 'Surf lesson for anyone who wants one', 'Off Jungutbatu', 'book', 30, 'Eid al-Adha holiday, so book ahead'),
      row('Afternoon', '', 'rest', 'Nothing. Mushroom Bay if we feel ambitious', 'Nusa Lembongan', 'free'),
      row('Evening', '', 'food', 'Sunset drinks and dinner', 'Sandy Bay Beach Club', 'walkin'),
    ],
  },
  {
    stop: 'nusa',
    night: 'Day room, then the overnight flight',
    rows: [
      row('Morning', '', 'rest', 'Last swim, slow breakfast', 'Lembongan', 'free'),
      row('2:00 PM', '3:00 PM', 'travel', 'Fast boat back to Bali', 'Lembongan to Sanur', 'book', 33, 'Holiday week. Reserve the return'),
      row('4:00 PM', '9:00 PM', 'rest', 'Day room to shower and pack, dinner on the sand', 'Near the airport, then Jimbaran', 'book'),
      row('10:30 PM', '', 'travel', 'Check in for the overnight flight', 'Denpasar (DPS)', 'book'),
    ],
  },
  {
    stop: 'beijing',
    night: 'Hotel in the Dongcheng hutongs',
    rows: [
      row('1:30 AM', '9:20 AM', 'flight', 'Overnight flight to Beijing, 7h 50m', 'DPS to Beijing Daxing (PKX), MU890', 'confirm', 290, 'Runs Wed, Fri and Sun this winter. Summer 2027 is not confirmed'),
      row('11:30 AM', '4:00 PM', 'rest', 'Drop bags and nap', 'Dongcheng', 'free'),
      row('5:30 PM', '8:00 PM', 'activity', 'Dumpling class, which is also dinner', 'Hutong kitchen', 'book', 40, 'Ask for egg, tofu or lamb fillings'),
    ],
  },
  {
    stop: 'beijing',
    night: 'Hotel in the Dongcheng hutongs',
    rows: [
      row('6:30 AM', '9:00 AM', 'travel', 'Private van to Jinshanling, 2h-2h 30m', 'Beijing to Jinshanling', 'book', 35),
      row('9:00 AM', '2:00 PM', 'activity', 'Great Wall ridge hike, ~10 km', 'Jinshanling, watchtower to watchtower', 'book', 15, 'We finish inside Jinshanling. The old route through to Simatai may be closed'),
      row('2:00 PM', '5:00 PM', 'travel', 'Late lunch, then the van back', 'Jinshanling to Beijing', 'included'),
      row('7:00 PM', '9:00 PM', 'food', 'Copper-pot lamb hotpot', 'Jubaoyuan, Niujie', 'walkin', undefined, 'Halal, no pork anywhere'),
    ],
  },
  {
    stop: 'beijing',
    night: 'Hotel in the Dongcheng hutongs',
    rows: [
      row('8:30 AM', '11:00 AM', 'activity', 'Forbidden City at opening', 'Enter by the Meridian Gate', 'book', 12, 'Tickets go on sale Fri May 14, 8:00 PM Bali time. Passports needed'),
      row('11:00 AM', '12:00 PM', 'activity', 'Up Jingshan hill for the rooftop view', 'Jingshan Park', 'walkin'),
      row('2:00 PM', '4:00 PM', 'activity', 'Kung fu class', 'Beijing studio', 'book', 38),
      row('7:00 PM', '9:00 PM', 'food', 'Peking duck', 'Siji Minfu', 'walkin', undefined, "Queue early. Dini's is the kosher option"),
    ],
  },
  {
    stop: 'xian',
    night: "Hotel by Xi'an's South Gate",
    rows: [
      row('9:00 AM', '1:15 PM', 'travel', "Bullet train to Xi'an, ~4h 15m", "Beijing West to Xi'an North", 'book', 110, 'Tickets open 15 days before. It is a Saturday'),
      row('2:30 PM', '4:00 PM', 'food', 'Soup dumplings and lamb soup', 'Jia San, Muslim Quarter', 'walkin', undefined, 'Beef and lamb only'),
      row('5:30 PM', '7:30 PM', 'activity', 'Bike race around the city wall, 14 km', 'Start at the South Gate', 'walkin', 16, 'Rain plan: Tang costume night'),
      row('8:30 PM', '10:00 PM', 'food', 'Smash-the-bowl rice wine', 'Yongxingfang', 'walkin'),
    ],
  },
  {
    stop: 'xian',
    night: "Hotel by Xi'an's South Gate",
    rows: [
      row('7:00 AM', '8:30 AM', 'travel', 'Fast train and shuttle to the mountain', "Xi'an North to Huashan North", 'book', 20, 'A Sunday, so take one of the first trains'),
      row('9:00 AM', '3:30 PM', 'activity', 'Cable car up West Peak, walk the peaks, cable car down', 'Mount Huashan, 5-6h of stairs', 'book', 105, 'No spare day here. In bad weather we lose it'),
      row('Midday', '', 'activity', 'The plank walk', 'South Peak, 2,150 m', 'walkin', 5, 'Harness is ¥30. The line can be hours long, so go here first'),
      row('5:00 PM', '6:30 PM', 'travel', "Train back to Xi'an", "Huashan North to Xi'an North", 'included'),
    ],
  },
  {
    stop: 'zhangjiajie',
    night: 'Hotel in Wulingyuan',
    rows: [
      row('7:30 AM', '8:30 AM', 'travel', 'Didi to the Terracotta Army, ~1h', "Xi'an to Lintong", 'walkin'),
      row('8:30 AM', '11:30 AM', 'activity', 'Terracotta Army, Pit 1 first', 'Lintong', 'book', 24),
      row('1:00 PM', '2:30 PM', 'food', 'Lunch in the Muslim Quarter, collect bags', "Xi'an", 'walkin'),
      row('Evening', '', 'flight', 'Fly to Zhangjiajie, ~1h 30m', "Xi'an (XIY) to Zhangjiajie (DYG)", 'book', 150),
      row('+1h', '', 'travel', 'Car to Wulingyuan, ~45 min', 'Airport to the park gate', 'book'),
    ],
  },
  {
    stop: 'zhangjiajie',
    night: 'Hotel in Wulingyuan',
    rows: [
      row('7:00 AM', '12:00 PM', 'activity', 'Avatar pillars before the crowds', 'Yuanjiajie, in the forest park', 'book', 85, 'Fog plan: Yellow Dragon Cave'),
      row('12:00 PM', '1:00 PM', 'food', 'Smoked tofu and corn cakes on the trail', 'Inside the park', 'walkin'),
      row('1:00 PM', '5:00 PM', 'activity', 'Quiet side: Yangjiajie and the iron ladders', 'Yangjiajie, Wulong Village', 'included'),
      row('7:00 PM', '9:00 PM', 'food', 'Night market', 'Xibu Street, Wulingyuan', 'walkin'),
    ],
  },
  {
    stop: 'hongkong',
    night: 'Hotel in Tsim Sha Tsui',
    rows: [
      row('7:00 AM', '8:00 AM', 'travel', 'Car to the city, drop bags at the station', 'Wulingyuan to Zhangjiajie West', 'walkin'),
      row('8:30 AM', '1:30 PM', 'activity', "Tianmen Mountain: cable car, glass walkway, 999 steps", 'Tianmen Mountain, in the city', 'book', 62, 'Book the earliest slot. We must be off the mountain by 1:30 PM'),
      row('3:10 PM', '9:50 PM', 'travel', 'Direct train to Hong Kong, 6h 40m', 'Zhangjiajie West to West Kowloon, G6079', 'book', 168, 'One a day, so do not miss it'),
    ],
  },
  {
    stop: 'hongkong',
    night: 'Hotel in Tsim Sha Tsui',
    rows: [
      row('8:00 AM', '10:00 AM', 'travel', 'MTR and minibus to Sai Kung, then a taxi', 'Tsim Sha Tsui to Sai Wan Pavilion', 'walkin', undefined, 'Village bus NR29 is infrequent, so plan on the taxi'),
      row('10:00 AM', '12:00 PM', 'activity', 'Hike over the headland', 'Sai Wan to Ham Tin, 1h 30m-2h', 'walkin'),
      row('12:00 PM', '4:00 PM', 'rest', 'Swim, beach-shack noodles, bodyboards', 'Ham Tin, Tai Long Wan', 'walkin', 15),
      row('4:00 PM', '4:30 PM', 'travel', 'Speedboat back to Sai Kung', 'Ham Tin or Sai Wan pier', 'walkin', 30, 'Ask the last boat time on arrival. No boats in rough seas'),
      row('8:00 PM', '', 'food', 'Last dinner: roast goose', "Kam's Roast Goose, Wan Chai", 'walkin', undefined, 'Mul Hayam in Tsim Sha Tsui is kosher'),
    ],
  },
  {
    stop: 'hongkong',
    night: 'Home',
    rows: [
      row('7:30 AM', '8:15 AM', 'travel', 'Airport Express', 'Kowloon to HKG', 'walkin'),
      row('11:00 AM', '2:00 PM', 'flight', 'Fly nonstop to Toronto, 15h', 'HKG to YYZ, Cathay CX828', 'book', undefined, 'In the May 7 price. Lands the same afternoon'),
    ],
  },
];
