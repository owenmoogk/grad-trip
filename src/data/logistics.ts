/**
 * Practical information that is not in the schedule. Checked on Dec 26, 2026 against travel.gc.ca and the
 * official entry sites. Check the entry rules again in April.
 */

export interface Link {
  label: string;
  url: string;
}

export const ENTRY: { place: string; country: 'china' | 'indonesia'; when: string; visa: string; tone: 'jade' | 'accent'; steps: { title: string; text: string; link?: Link }[] }[] = [
  {
    place: 'Mainland China',
    country: 'china',
    when: 'May 7 to 15',
    visa: 'No visa',
    tone: 'jade',
    steps: [
      { title: 'Up to 30 days', text: 'Visa-free on a Canadian passport until December 31, 2028.', link: { label: 'Official notice', url: 'https://bio.visaforchina.cn/YOW4_EN/tongzhigonggao/587724378804981760.html' } },
      { title: 'Arrival card', text: 'Free. Fill it in online in the three days before landing, or at the airport.', link: { label: 'Arrival card', url: 'https://s.nia.gov.cn/ArrivalCardFillingPC/' } },
      { title: 'Police registration', text: 'Required within 24 hours of arriving. Hotels do it when we check in, so everyone shows a passport.' },
    ],
  },
  {
    place: 'Hong Kong',
    country: 'china',
    when: 'May 15 to 17',
    visa: 'No visa',
    tone: 'jade',
    steps: [
      { title: 'Up to 90 days', text: 'Visa-free on a Canadian passport.', link: { label: 'Canadian advice', url: 'https://travel.gc.ca/destinations/hong-kong' } },
      { title: 'It counts as leaving China', text: 'We could not go back to the mainland without entering China again.' },
      { title: 'No vapes', text: 'Bringing in e-cigarettes is illegal, with heavy fines.' },
    ],
  },
  {
    place: 'Indonesia',
    country: 'indonesia',
    when: 'May 17 to 27',
    visa: 'Visa needed, about CA$51 with the levy',
    tone: 'accent',
    steps: [
      { title: 'Visa on arrival', text: 'Rp500,000 for 30 days. Buy it online to skip a line, and only from the official site.', link: { label: 'Official visa site', url: 'https://evisa.imigrasi.go.id/' } },
      { title: 'All Indonesia form', text: 'Free and required. It opens 72 hours before landing, so fill it in from Hong Kong. Save the QR code.', link: { label: 'Declaration form', url: 'https://allindonesia.imigrasi.go.id/' } },
      { title: 'Bali tourist levy', text: 'Rp150,000, paid once. Save the QR code.', link: { label: 'Love Bali', url: 'https://lovebali.baliprov.go.id/' } },
      { title: 'Flight home', text: 'They can ask for proof, so keep the May 27 booking on your phone.' },
    ],
  },
];

export const PASSPORT_NOTE =
  'Passports must be valid until at least November 17, 2027, six months after we reach Bali, with one blank page. This page assumes Canadian passports.';

export const EVERYDAY_PLACES = ['Mainland China', 'Hong Kong', 'Bali and Java'] as const;

/** One cell for each of EVERYDAY_PLACES, in order */
export const EVERYDAY: { topic: string; cells: [Cell, Cell, Cell] }[] = [
  {
    topic: 'Maps',
    cells: [
      { main: 'Amap', text: 'Has an English version. Apple Maps is the backup. Google Maps can be off by up to 500 m.' },
      { main: 'Google Maps', text: 'Works normally, including transit.' },
      { main: 'Google Maps', text: 'Download Lembongan and Banyuwangi for offline use.' },
    ],
  },
  {
    topic: 'Paying',
    cells: [
      { main: 'Alipay', text: 'Scan or show a QR code, even at street stalls. WeChat Pay is the backup.' },
      { main: 'Card or phone tap', text: 'Carry some cash for markets and small restaurants.' },
      { main: 'Cash and card', text: 'Rupiah for warungs, drivers and markets. Cards at bigger places.' },
    ],
  },
  {
    topic: 'Rides',
    cells: [
      { main: 'DiDi', text: 'Inside Alipay, in English. Order two cars for five people.' },
      { main: 'Metro', text: 'Red taxis are easy to find. Many want cash.' },
      { main: 'Grab', text: 'Takes foreign cards more reliably than Gojek. Parts of Ubud and Uluwatu do not allow pickups, so walk a little or use a local driver.' },
    ],
  },
  {
    topic: 'City transit',
    cells: [
      { main: 'Alipay transit code', text: 'Turn on the code for each city, then scan at the gate.' },
      { main: 'Contactless card', text: 'Tap at the metro gates. Get an Octopus card for minibuses and small shops.' },
      { main: 'None to rely on', text: 'We use drivers and boats.' },
    ],
  },
  {
    topic: 'Internet',
    cells: [
      { main: 'Roaming eSIM', text: 'Google, WhatsApp and Instagram are blocked on hotel Wi-Fi, but work on roaming data.' },
      { main: 'Open', text: 'Check that the eSIM covers Hong Kong. Many China plans do not.' },
      { main: 'Open', text: 'Expect weak signal on Penida and at Ijen.' },
    ],
  },
  {
    topic: 'Plugs',
    cells: [
      { main: 'Types A and I, 220 V', text: 'Two-pin Canadian plugs usually fit. Three-pin ones need an adapter.' },
      { main: 'Type G, 220 V', text: 'The big British plug. Adapter needed.' },
      { main: 'Types C and F, 230 V', text: 'Round European pins. Adapter needed.' },
    ],
  },
  {
    topic: 'Water',
    cells: [
      { main: 'Bottled or boiled', text: 'Hotels have a kettle.' },
      { main: 'Tap is fine', text: 'Refill here.' },
      { main: 'Bottled only', text: 'Brush your teeth with it too.' },
    ],
  },
  {
    topic: 'Tipping',
    cells: [
      { main: 'No', text: 'Not expected.' },
      { main: 'Not extra', text: 'Restaurants often add 10%.' },
      { main: 'Optional', text: 'Nice for drivers and guides.' },
    ],
  },
  {
    topic: 'Emergency',
    cells: [
      { main: '110 police, 120 ambulance', text: 'Canadian embassy, Beijing: +86 10 5139 4000' },
      { main: '999', text: 'Canadian consulate: +852 3719 4700' },
      { main: '112, or 110 for police', text: 'Bali has no Canadian office. The Australian consulate helps Canadians: +62 361 2000 100' },
    ],
  },
];

interface Cell {
  main: string;
  text: string;
}

export const EMERGENCY_NOTE = 'Ottawa answers day and night, from anywhere: +1 613 996 8885, and accepts collect calls.';

export const SETUP: { when: string; what: string; text: string }[] = [
  { when: 'Now', what: 'Passports', text: 'Check the expiry date and renew early if it is before November 17, 2027.' },
  { when: 'April', what: 'Travel clinic', text: 'Ask about hepatitis A and typhoid, and rabies for Bali.' },
  { when: 'April', what: 'Alipay and WeChat', text: 'Add a Visa or Mastercard and verify your passport. Do both, since either one can reject a card. WeChat may ask a friend to confirm you.' },
  { when: 'April', what: 'Travel insurance', text: 'Check that it covers hiking at Huashan and Ijen, snorkelling, and medical evacuation.' },
  { when: 'Late April', what: 'Apps', text: 'Amap, Alipay, WeChat, Trip.com, Google Translate with offline Chinese and Indonesian, Grab and WhatsApp.' },
  { when: 'May 3 to 6', what: 'China arrival card', text: 'Fill it in, and install the eSIM before leaving home.' },
  { when: 'May 14 to 16', what: 'Indonesia', text: 'All Indonesia form, visa and Bali levy. Keep screenshots of all three.' },
];

export const MONEY: { title: string; text: string }[] = [
  { title: 'Keep Alipay payments under ¥200', text: 'Foreign cards pay no fee up to ¥200, then 3% on the whole amount. Split bigger bills five ways.' },
  { title: 'Carry about ¥300 each', text: 'For the day a phone dies or a card is refused.' },
  { title: 'Use ATMs inside banks', text: 'Card skimming is common on street machines in Bali. Cover the keypad.' },
  { title: 'Pay in the local currency', text: 'If a card machine offers Canadian dollars, say no. The rate is worse.' },
];

export const TIPS: { title: string; text: string }[] = [
  { title: 'Save addresses in Chinese', text: 'Screenshot the hotel name and address for drivers. English names often do not work.' },
  { title: 'Search by place name in Amap', text: 'The map links in our schedule open Google Maps. In mainland China, use them to see the name, then search for it in Amap.' },
  { title: 'Passport every day in China', text: 'It is the ticket for trains, Tiananmen, the Forbidden City and most big sights.' },
  { title: 'Bring a power bank', text: 'In China, everything runs on your phone. See the 3C rule under packing.' },
];

export const HEALTH: { title: string; text: string }[] = [
  { title: 'Plank walk', text: 'Keep both clips on the cable, and skip it if it is wet.' },
  { title: 'Ijen gas', text: 'Wear the mask in the crater and leave when the guide says. The park asks for a recent health certificate.' },
  { title: 'The sea', text: 'The shore break at Kelingking is dangerous, so look but do not swim there.' },
  { title: 'No scooters', text: 'Crashes are the main cause of death for foreigners in Bali. Most insurance will not pay without a motorcycle licence.' },
  { title: 'Alcohol in Bali', text: 'Fake spirits have killed people. Stick to beer or sealed, known brands, and skip cheap cocktails and arak.' },
  { title: 'Monkeys and dogs', text: 'Rabies is present. After any bite or scratch, wash it and see a doctor the same day.' },
];

export const SCAMS: { where: string; title: string; text: string }[] = [
  { where: 'Beijing', title: 'Tea house invitation', text: 'Friendly strangers near Tiananmen want to practise English, then the bill is huge. Say no and keep walking.' },
  { where: 'China', title: 'Fake police calls', text: 'Someone claims you broke a law and asks for a transfer. Hang up. Police do not collect money by phone.' },
  { where: 'China and Bali', title: 'Taxi touts', text: 'Ignore drivers inside arrivals. Use DiDi or Grab, or the car we booked.' },
  { where: 'Shenzhen', title: 'Untested gadgets', text: 'In Huaqiangbei, switch it on and check it before paying. Assume brand names are copies.' },
  { where: 'Bali', title: 'Money changers', text: 'A rate that looks too good means bills disappear during the count. Use a bank ATM.' },
  { where: 'Bali', title: 'Fake visa and levy sites', text: 'Copies of the official sites charge extra. Use only the links on this page.' },
  { where: 'Ubud', title: 'Monkey Forest thieves', text: 'Monkeys grab phones, glasses and bags. Keep them put away.' },
];

export const PACKING: { title: string; text: string }[] = [
  { title: 'One warm layer', text: 'Ijen before dawn is about 10°C, and the top of Huashan is cold and windy.' },
  { title: 'Rain shell and grippy shoes', text: 'For Zhangjiajie, Hong Kong and the hikes.' },
  { title: 'Headlamp', text: 'For the Ijen climb in the dark.' },
  { title: 'Temple clothes', text: 'Shoulders and knees covered. A light sarong works.' },
  { title: 'Universal adapter', text: 'One each. We use three kinds of socket.' },
  { title: 'Tissues and sanitizer', text: 'Many public toilets in China have no paper.' },
];

export const NOT_ALLOWED: { title: string; text: string }[] = [
  { title: 'Power banks without a 3C mark', text: "Banned on flights within China, which includes Xi'an to Zhangjiajie. Look for the CCC logo, stay under 100 Wh, and keep it in your carry-on." },
  { title: 'Vapes', text: 'Illegal to bring into Hong Kong.' },
  { title: 'Codeine and morphine', text: 'Illegal to bring into Indonesia without permission, even in small amounts. Check cold and pain medicine.' },
  { title: 'Cannabis and other drugs', text: 'Severe penalties everywhere we go. That includes CBD and edibles.' },
];
