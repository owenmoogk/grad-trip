import { row, type ScheduleDay } from './types';

/** May 7 to May 28, one entry per day. */
export const CHINA_SCHEDULE: ScheduleDay[] = [
  {
    stop: null,
    night: 'On the plane',
    rows: [
      row('10:25 AM', '', 'flight', 'Fly Toronto to Beijing via Hong Kong, 20h', 'Toronto Pearson (YYZ)', 'book', 2117, 'Cathay Pacific, both long flights. Korean Air is CA$2,019 but lands at 9:30 PM'),
    ],
  },
  {
    stop: 'beijing',
    night: 'Hotel in the Dongcheng hutongs',
    rows: [
      row('6:25 PM', '7:30 PM', 'flight', 'Land in Beijing, passport control', 'Capital Airport (PEK)', 'book', undefined, 'No visa needed for Canadians'),
      row('7:30 PM', '8:30 PM', 'travel', 'Airport train and subway, or a Didi', 'PEK to Dongcheng', 'walkin', 15),
      row('9:00 PM', '10:30 PM', 'food', 'Peking duck', 'Siji Minfu', 'walkin', undefined, 'Long queue. Join the list on the way in from the airport'),
    ],
  },
  {
    stop: 'beijing',
    night: 'Hotel in the Dongcheng hutongs',
    rows: [
      row('8:30 AM', '11:00 AM', 'activity', 'Forbidden City at opening', 'Enter by the Meridian Gate', 'book', 12, 'Tickets go on sale Sun May 2, 8:00 AM Toronto time. Passports needed'),
      row('11:00 AM', '12:00 PM', 'activity', 'Up Jingshan hill for the rooftop view', 'Jingshan Park', 'walkin'),
      row('2:00 PM', '4:00 PM', 'activity', 'Kung fu class', 'Beijing studio', 'book', 38),
      row('5:30 PM', '8:00 PM', 'activity', 'Dumpling class, which is also dinner', 'Hutong kitchen', 'book', 40, 'Ask for egg, tofu or lamb fillings'),
    ],
  },
  {
    stop: 'beijing',
    night: 'Hotel in the Dongcheng hutongs',
    rows: [
      row('6:30 AM', '9:00 AM', 'travel', 'Private van to Jinshanling, 2h-2h 30m', 'Beijing to Jinshanling', 'book', 35),
      row('9:00 AM', '2:00 PM', 'activity', 'Great Wall ridge hike, ~10 km', 'Jinshanling, watchtower to watchtower', 'book', 15, 'We finish inside Jinshanling. The old route through to Simatai may be closed. Bring 2 L of water'),
      row('2:00 PM', '5:00 PM', 'travel', 'Late lunch, then the van back', 'Jinshanling to Beijing', 'included'),
      row('7:00 PM', '9:00 PM', 'food', 'Copper-pot lamb hotpot', 'Jubaoyuan, Niujie', 'walkin', undefined, 'Halal, no pork anywhere'),
    ],
  },
  {
    stop: 'xian',
    night: "Hotel by Xi'an's South Gate",
    rows: [
      row('9:00 AM', '12:00 PM', 'rest', 'Sleep in, jianbing, wander the hutongs', 'Dongcheng', 'free'),
      row('2:00 PM', '6:15 PM', 'travel', "Bullet train to Xi'an, ~4h 15m", "Beijing West to Xi'an North", 'book', 110, 'Tickets open 15 days before. Several trains each afternoon'),
      row('8:00 PM', '10:00 PM', 'food', 'Smash-the-bowl rice wine and street food', 'Yongxingfang', 'walkin'),
    ],
  },
  {
    stop: 'xian',
    night: "Hotel by Xi'an's South Gate",
    rows: [
      row('7:30 AM', '8:30 AM', 'travel', 'Didi to the Terracotta Army, ~1h', "Xi'an to Lintong", 'walkin'),
      row('8:30 AM', '11:30 AM', 'activity', 'Terracotta Army, Pit 1 first', 'Lintong', 'book', 24),
      row('2:00 PM', '4:00 PM', 'activity', 'Pull your own biangbiang noodles', 'Noodle class in town', 'book', 30, 'This is a late lunch'),
      row('5:30 PM', '7:30 PM', 'activity', 'Bike race around the city wall, 14 km', 'Start at the South Gate', 'walkin', 16, 'Rain plan: Tang costume night'),
      row('8:00 PM', '10:00 PM', 'food', 'Lamb skewers and beef soup dumplings', 'Muslim Quarter, Jia San', 'walkin'),
    ],
  },
  {
    stop: 'xian',
    night: "Hotel by Xi'an's South Gate",
    rows: [
      row('7:00 AM', '8:30 AM', 'travel', 'Fast train and shuttle to the mountain', "Xi'an North to Huashan North", 'book', 20, 'Take one of the first trains'),
      row('9:00 AM', '3:30 PM', 'activity', 'Cable car up West Peak, walk the peaks, cable car down', 'Mount Huashan, 5-6h of stairs', 'book', 100, 'Check wind and rain that morning'),
      row('Midday', '', 'activity', 'The plank walk', 'South Peak, 2,150 m', 'walkin', 5, 'Harness is ¥30. The line can be hours long, so go here first'),
      row('5:00 PM', '6:30 PM', 'travel', "Train back to Xi'an", "Huashan North to Xi'an North", 'included'),
    ],
  },
  {
    stop: 'zhangjiajie',
    night: 'Hotel in Wulingyuan',
    rows: [
      row('Morning', '', 'flight', 'Fly to Zhangjiajie, ~1h 30m', "Xi'an (XIY) to Zhangjiajie (DYG)", 'book', 150, 'Needs to land before noon for Tianmen to fit'),
      row('1:00 PM', '5:30 PM', 'activity', "Tianmen Mountain: cable car, glass walkway, 999 steps", 'Tianmen Mountain, in the city', 'book', 60, 'Leave bags at the cable car station. Fog plan: Yellow Dragon Cave'),
      row('5:30 PM', '6:30 PM', 'travel', 'Car to Wulingyuan, ~45 min', 'City to the park gate', 'walkin'),
      row('7:30 PM', '9:00 PM', 'food', 'Sanxiaguo dry pot', 'Wulingyuan', 'walkin', undefined, 'Usually pork. Order it with tofu and mushrooms'),
    ],
  },
  {
    stop: 'zhangjiajie',
    night: 'Hotel in Wulingyuan',
    rows: [
      row('7:00 AM', '12:00 PM', 'activity', 'Avatar pillars before the crowds', 'Yuanjiajie, in the forest park', 'book', 80, 'Park pass covers several days. It is a Saturday, so be at the gate at opening'),
      row('12:00 PM', '1:00 PM', 'food', 'Smoked tofu and corn cakes on the trail', 'Inside the park', 'walkin'),
      row('1:00 PM', '5:00 PM', 'activity', 'Quiet side: Yangjiajie and the iron ladders', 'Yangjiajie, Wulong Village', 'included', undefined, 'If it is foggy, swap today with Sunday'),
      row('7:00 PM', '9:00 PM', 'food', 'Night market', 'Xibu Street, Wulingyuan', 'walkin'),
    ],
  },
  {
    stop: 'zhangjiajie',
    night: 'Hotel in Wulingyuan',
    rows: [
      row('8:30 AM', '9:15 AM', 'travel', 'Car to the Grand Canyon', 'Wulingyuan to Cili', 'walkin'),
      row('9:30 AM', '2:00 PM', 'activity', 'Glass bridge, zipline and canyon slides', 'Zhangjiajie Grand Canyon', 'book', 60),
      row('Anytime', '', 'activity', 'Optional: 260 m bungee', 'Off the glass bridge', 'book', undefined, '¥2,998, about CA$590 extra. Not in our budget'),
      row('Afternoon', '', 'rest', 'Laundry, nap, foot massage', 'Wulingyuan', 'free'),
    ],
  },
  {
    stop: 'yangshuo',
    night: 'Guesthouse on the Yulong River',
    rows: [
      row('Morning', '', 'travel', 'Direct fast train to Guilin, 7h-7h 30m', 'Zhangjiajie West to Guilin', 'book', 65, 'Only one direct train a day was listed. Changing in Changsha is the backup'),
      row('Late afternoon', '', 'travel', 'Van to Yangshuo, ~1h 30m', 'Guilin to the Yulong River', 'book', 15),
      row('7:30 PM', '9:00 PM', 'food', 'Beer fish', 'Xie Dajie, Yangshuo', 'walkin', undefined, 'Order carp, not catfish'),
    ],
  },
  {
    stop: 'yangshuo',
    night: 'Guesthouse on the Yulong River',
    rows: [
      row('8:30 AM', '12:30 PM', 'activity', 'Beginner rock climbing with a guide', 'Limestone crags near Yangshuo', 'book', 75, 'Rain plan: water cave and mud baths'),
      row('1:00 PM', '2:00 PM', 'food', 'Guilin rice noodles', 'Yangshuo', 'walkin', undefined, 'Topped with pork. Ask for egg and peanuts'),
      row('4:00 PM', '6:30 PM', 'activity', 'E-bikes to Moon Hill, up to the arch for sunset', 'Moon Hill', 'walkin', 5),
    ],
  },
  {
    stop: 'yangshuo',
    night: 'Guesthouse on the Yulong River',
    rows: [
      row('9:00 AM', '11:00 AM', 'activity', 'Bamboo raft down the river', 'Yulong River', 'book', 30),
      row('11:00 AM', '4:00 PM', 'rest', 'E-bikes between swimming holes, long lunch', 'Along the Yulong', 'walkin', 5),
      row('Evening', '', 'food', 'Osmanthus wine and snacks', 'West Street', 'walkin'),
    ],
  },
  {
    stop: 'yangshuo',
    night: 'Guesthouse on the Yulong River',
    rows: [
      row('8:00 AM', '9:00 AM', 'travel', 'Car to Xingping', 'Yangshuo to Xingping', 'walkin'),
      row('9:00 AM', '11:30 AM', 'activity', 'Laozhai Hill scramble, ~45 min up', 'Above the Li River', 'walkin', undefined, 'Steep, with ladders. Skip it if the rock is wet'),
      row('4:00 PM', '7:30 PM', 'activity', 'Market run and beer fish cooking class', 'Farmhouse near Yangshuo', 'book', 40),
    ],
  },
  {
    stop: 'lijiang',
    night: 'Courtyard inn in Lijiang',
    rows: [
      row('Morning', '', 'travel', 'Car to Guilin airport, ~1h 30m', 'Yangshuo to KWL', 'book'),
      row('Midday', '', 'flight', 'Fly to Lijiang, ~2h 10m', 'Guilin (KWL) to Lijiang (LJG)', 'confirm', 160, 'May not run on Fridays. Backup is a connection in Kunming'),
      row('Evening', '', 'food', 'Black goat hotpot, easy night', 'Lijiang old town', 'walkin', undefined, 'We are at 2,400 m, so drink water'),
    ],
  },
  {
    stop: 'lijiang',
    night: 'Halfway Guesthouse, on the trail',
    rows: [
      row('8:30 AM', '10:30 AM', 'travel', 'Bus to the trailhead, ~2h', 'Lijiang to Qiaotou', 'book', 10, 'Leave the big bags at the inn'),
      row('10:30 AM', '4:30 PM', 'activity', 'High trail day 1: the 28 bends', 'Qiaotou to Halfway, 5-6h', 'walkin', 10, '¥45 gorge entry. Call the guesthouse first about rockfall'),
      row('Evening', '', 'rest', 'Dinner facing Jade Dragon Snow Mountain', 'Halfway Guesthouse', 'book'),
    ],
  },
  {
    stop: 'lijiang',
    night: 'Courtyard inn in Lijiang',
    rows: [
      row('8:30 AM', '11:00 AM', 'activity', 'High trail day 2: cliff path and waterfall', "Halfway to Tina's, ~2h", 'free'),
      row('11:00 AM', '3:00 PM', 'activity', 'Down to the river rapids and back up', 'Middle Tiger Leaping Gorge', 'walkin', 5, 'Steep ladders, small cash tolls. Optional'),
      row('3:30 PM', '6:30 PM', 'travel', 'Bus back to Lijiang', "Tina's Guesthouse to Lijiang", 'book', 15, 'Usually the last bus, so be there by 3:00 PM'),
    ],
  },
  {
    stop: 'lijiang',
    night: 'Courtyard inn in Lijiang',
    rows: [
      row('9:00 AM', '12:00 PM', 'activity', 'Hammer your own silver ring', 'Shuhe old town', 'book', 60),
      row('1:00 PM', '5:00 PM', 'activity', 'Turquoise pools under a snow peak', 'Blue Moon Valley', 'book', 40, 'About 45 min by car each way'),
      row('7:00 PM', '9:00 PM', 'activity', 'Naxi circle dance, join in', 'Old town square', 'walkin'),
    ],
  },
  {
    stop: 'hongkong',
    night: 'Hotel in Tsim Sha Tsui',
    rows: [
      row('Morning', '', 'flight', 'Fly to Hong Kong, ~2h 45m', 'Lijiang (LJG) to HKG', 'confirm', 215, 'Not every day. Check Tuesdays before booking around it'),
      row('4:30 PM', '7:00 PM', 'activity', 'Evening surf, if we land early enough', 'Big Wave Bay, ~1h from the hotel', 'walkin', 25, 'Otherwise swap it for Thursday evening'),
      row('8:30 PM', '', 'food', 'Roast goose', "Kam's Roast Goose, Wan Chai", 'walkin', undefined, 'Mul Hayam in Tsim Sha Tsui is kosher'),
    ],
  },
  {
    stop: 'hongkong',
    night: 'Hotel in Tsim Sha Tsui',
    rows: [
      row('8:00 AM', '10:00 AM', 'travel', 'MTR and minibus to Sai Kung, then a taxi', 'Tsim Sha Tsui to Sai Wan Pavilion', 'walkin', undefined, 'Village bus NR29 is infrequent, so plan on the taxi'),
      row('10:00 AM', '12:00 PM', 'activity', 'Hike over the headland', 'Sai Wan to Ham Tin, 1h 30m-2h', 'walkin'),
      row('12:00 PM', '4:00 PM', 'rest', 'Swim, beach-shack noodles, nap', 'Ham Tin, Tai Long Wan', 'free'),
      row('4:00 PM', '4:30 PM', 'travel', 'Speedboat back to Sai Kung', 'Ham Tin or Sai Wan pier', 'walkin', 30, 'Ask the last boat time on arrival. No boats in rough seas'),
      row('Evening', '', 'food', 'Seafood street dinner', 'Sai Kung waterfront', 'walkin', undefined, 'Steamed grouper instead of shellfish'),
    ],
  },
  {
    stop: 'hongkong',
    night: 'Hotel in Tsim Sha Tsui',
    rows: [
      row('9:00 AM', '3:30 PM', 'activity', 'Guided kayak to sea arches and rock columns', 'Sai Kung', 'book', 60, 'Includes snorkelling and a stop on Sharp Island'),
      row('5:00 PM', '6:30 PM', 'food', 'Late dim sum', 'Tim Ho Wan', 'walkin', undefined, 'LockCha Tea House is the vegetarian one'),
      row('8:00 PM', '', 'rest', 'Harbour ferry and last-night drinks', 'Star Ferry, Tsim Sha Tsui', 'walkin'),
    ],
  },
  {
    stop: 'hongkong',
    night: 'Home',
    rows: [
      row('7:30 AM', '8:15 AM', 'travel', 'Airport Express', 'Kowloon to HKG', 'walkin'),
      row('11:00 AM', '2:00 PM', 'flight', 'Fly nonstop to Toronto, 15h', 'HKG to YYZ', 'book', undefined, 'In the May 7 price. Lands the same afternoon'),
    ],
  },
];
