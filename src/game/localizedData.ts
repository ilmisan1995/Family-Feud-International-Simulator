import { DEFAULT_FAST_MONEY_SETS, DEFAULT_QUESTIONS } from './questions';
import {
  FAST_MONEY_BAN,
  FAST_MONEY_BTK,
  FAST_MONEY_JV,
  FAST_MONEY_MIN,
  FAST_MONEY_SU,
  QUESTIONS_BAN,
  QUESTIONS_BTK,
  QUESTIONS_JV,
  QUESTIONS_MIN,
  QUESTIONS_SU,
} from './regionalData';
import {
  normalizeBoardLanguage,
  type BoardLanguage,
  type FastMoneySet,
  type SurveyQuestion,
} from './types';

export const QUESTIONS_EN_US: SurveyQuestion[] = [
  {
    id: 'en_us_q1',
    category: 'Morning Routine',
    question: 'Name something people do first thing when they wake up in the morning.',
    answers: [
      { text: 'CHECK PHONE', points: 28, aliases: ['phone', 'cell', 'cell phone', 'text', 'scroll'] },
      { text: 'USE BATHROOM', points: 20, aliases: ['bathroom', 'toilet', 'pee', 'brush teeth', 'wash face'] },
      { text: 'DRINK COFFEE', points: 16, aliases: ['coffee', 'water', 'tea', 'drink'] },
      { text: 'TURN OFF ALARM', points: 11, aliases: ['alarm', 'snooze', 'clock'] },
      { text: 'STRETCH', points: 8, aliases: ['yawn', 'workout', 'exercise'] },
      { text: 'MAKE BED', points: 7, aliases: ['bed', 'blanket', 'pillows'] },
      { text: 'CHECK TIME', points: 5, aliases: ['time', 'watch', 'clock'] },
      { text: 'EAT BREAKFAST', points: 5, aliases: ['breakfast', 'eat', 'cereal'] },
    ],
  },
  {
    id: 'en_us_q2',
    category: 'Fast Food',
    question: 'Name a food Americans love to eat with ketchup.',
    answers: [
      { text: 'FRENCH FRIES', points: 36, aliases: ['fries', 'chips', 'potato fries'] },
      { text: 'HAMBURGER', points: 22, aliases: ['burger', 'cheeseburger', 'burgers'] },
      { text: 'HOT DOG', points: 14, aliases: ['hotdog', 'frank', 'sausage'] },
      { text: 'CHICKEN NUGGET', points: 9, aliases: ['nuggets', 'chicken', 'tenders'] },
      { text: 'SCRAMBLED EGGS', points: 7, aliases: ['eggs', 'egg', 'omelet'] },
      { text: 'HASH BROWNS', points: 5, aliases: ['potatoes', 'tots', 'tater tots'] },
      { text: 'MEATLOAF', points: 4, aliases: ['meat', 'steak'] },
      { text: 'ONION RINGS', points: 3, aliases: ['onion', 'rings'] },
    ],
  },
  {
    id: 'en_us_q3',
    category: 'Work & Traffic',
    question: 'Name the most common excuse for being late to work.',
    answers: [
      { text: 'TRAFFIC', points: 32, aliases: ['traffic jam', 'cars', 'highway'] },
      { text: 'OVERSLEPT', points: 22, aliases: ['sleep', 'alarm', 'slept in', 'late wake'] },
      { text: 'FLAT TIRE', points: 12, aliases: ['car trouble', 'car', 'tire', 'broke down'] },
      { text: 'BAD WEATHER', points: 10, aliases: ['rain', 'snow', 'storm', 'weather'] },
      { text: 'FEELING SICK', points: 8, aliases: ['sick', 'doctor', 'ill', 'headache'] },
      { text: 'KIDS SCHOOL', points: 7, aliases: ['kids', 'family', 'drop off', 'school'] },
      { text: 'LOST KEYS', points: 5, aliases: ['keys', 'wallet', 'forgot'] },
      { text: 'MISSED BUS', points: 4, aliases: ['bus', 'train', 'subway', 'transit'] },
    ],
  },
  {
    id: 'en_us_q4',
    category: 'Around The House',
    question: 'Name something you are always losing around the house.',
    answers: [
      { text: 'TV REMOTE', points: 28, aliases: ['remote', 'clicker', 'control'] },
      { text: 'HOUSE KEYS', points: 22, aliases: ['keys', 'car keys', 'key'] },
      { text: 'CELL PHONE', points: 14, aliases: ['phone', 'mobile', 'smartphone'] },
      { text: 'SOCKS', points: 11, aliases: ['sock', 'one sock'] },
      { text: 'CHARGER', points: 9, aliases: ['cord', 'cable', 'phone charger'] },
      { text: 'GLASSES', points: 7, aliases: ['reading glasses', 'sunglasses', 'specs'] },
      { text: 'PEN', points: 5, aliases: ['pencil', 'marker'] },
      { text: 'SCISSORS', points: 4, aliases: ['tape', 'clippers'] },
    ],
  },
  {
    id: 'en_us_q5',
    category: 'Weekend Fun',
    question: 'Name a place where people spend way too much money on weekends.',
    answers: [
      { text: 'SHOPPING MALL', points: 26, aliases: ['mall', 'store', 'shopping', 'clothes'] },
      { text: 'RESTAURANT', points: 22, aliases: ['dinner', 'dining', 'bar', 'food'] },
      { text: 'GROCERY STORE', points: 15, aliases: ['grocery', 'supermarket', 'walmart', 'costco', 'target'] },
      { text: 'MOVIE THEATER', points: 11, aliases: ['movies', 'cinema', 'theater'] },
      { text: 'CASINO', points: 9, aliases: ['gambling', 'vegas'] },
      { text: 'THEME PARK', points: 7, aliases: ['disney', 'amusement', 'park'] },
      { text: 'COFFEE SHOP', points: 5, aliases: ['coffee', 'starbucks', 'cafe'] },
      { text: 'GAS STATION', points: 5, aliases: ['gas', 'fuel', 'snacks'] },
    ],
  },
  {
    id: 'en_us_q6',
    category: 'Payday',
    question: 'Name the first thing you buy or pay as soon as you get paid.',
    answers: [
      { text: 'RENT MORTGAGE', points: 32, aliases: ['rent', 'mortgage', 'house', 'bills'] },
      { text: 'GROCERIES', points: 20, aliases: ['food', 'shopping', 'supermarket'] },
      { text: 'UTILITY BILLS', points: 14, aliases: ['bills', 'electric', 'wifi', 'phone bill'] },
      { text: 'NICE DINNER', points: 11, aliases: ['dinner', 'food', 'takeout', 'treat'] },
      { text: 'GAS', points: 8, aliases: ['fuel', 'car'] },
      { text: 'SAVINGS', points: 6, aliases: ['save', 'bank', 'invest'] },
      { text: 'NEW CLOTHES', points: 5, aliases: ['clothes', 'shoes', 'amazon'] },
      { text: 'COFFEE', points: 4, aliases: ['starbucks', 'drink'] },
    ],
  },
];

export const QUESTIONS_EN_GB: SurveyQuestion[] = [
  {
    id: 'en_gb_q1',
    category: 'Morning Brew',
    question: 'Name something Brits do immediately after getting out of bed.',
    answers: [
      { text: 'PUT KETTLE ON', points: 30, aliases: ['kettle', 'tea', 'cuppa', 'brew', 'coffee'] },
      { text: 'CHECK MOBILE', points: 20, aliases: ['mobile', 'phone', 'texts'] },
      { text: 'USE LOO', points: 16, aliases: ['loo', 'toilet', 'bathroom', 'wash'] },
      { text: 'BRUSH TEETH', points: 10, aliases: ['teeth', 'shower'] },
      { text: 'TURN ALARM OFF', points: 8, aliases: ['alarm', 'snooze'] },
      { text: 'OPEN CURTAINS', points: 6, aliases: ['curtains', 'blinds', 'window', 'weather'] },
      { text: 'STRETCH', points: 5, aliases: ['yawn', 'exercise'] },
      { text: 'FEED THE PET', points: 5, aliases: ['pet', 'cat', 'dog'] },
    ],
  },
  {
    id: 'en_gb_q2',
    category: 'British Classic',
    question: 'Name a classic food people order at a British chippy or pub.',
    answers: [
      { text: 'FISH AND CHIPS', points: 38, aliases: ['fish', 'chips', 'cod', 'haddock'] },
      { text: 'SUNDAY ROAST', points: 18, aliases: ['roast', 'yorkshire', 'beef'] },
      { text: 'PIE AND MASH', points: 13, aliases: ['pie', 'steak pie', 'mash'] },
      { text: 'SAUSAGE CHIPS', points: 10, aliases: ['sausage', 'bangers', 'bangers and mash'] },
      { text: 'CURRY', points: 8, aliases: ['tikka', 'chicken tikka', 'curry sauce'] },
      { text: 'BURGER', points: 5, aliases: ['cheeseburger', 'beef burger'] },
      { text: 'SCAMPI', points: 4, aliases: ['prawns', 'calamari'] },
      { text: 'MUSHY PEAS', points: 4, aliases: ['peas', 'gravy'] },
    ],
  },
  {
    id: 'en_gb_q3',
    category: 'Daily Commute',
    question: 'Name a classic excuse for arriving late to the office in the UK.',
    answers: [
      { text: 'TRAIN DELAYED', points: 30, aliases: ['train', 'tube', 'rail', 'signal', 'leaves'] },
      { text: 'TRAFFIC JAM', points: 22, aliases: ['traffic', 'motorway', 'm25', 'roadworks'] },
      { text: 'BUS WAS LATE', points: 14, aliases: ['bus', 'missed bus'] },
      { text: 'OVERSLEPT', points: 11, aliases: ['alarm', 'slept in', 'tired'] },
      { text: 'POURING RAIN', points: 8, aliases: ['rain', 'weather', 'flood'] },
      { text: 'FEELING UNWELL', points: 6, aliases: ['ill', 'sick', 'cold', 'flu'] },
      { text: 'LOST KEYS', points: 5, aliases: ['keys', 'wallet', 'oyster'] },
      { text: 'FLAT TYRE', points: 4, aliases: ['tyre', 'puncture', 'car'] },
    ],
  },
  {
    id: 'en_gb_q4',
    category: 'Household Items',
    question: 'Name something that always goes missing in a British home.',
    answers: [
      { text: 'TV REMOTE', points: 26, aliases: ['remote', 'telly remote', 'clicker'] },
      { text: 'KEYS', points: 22, aliases: ['house keys', 'car keys', 'front door key'] },
      { text: 'UMBRELLA', points: 14, aliases: ['brolly', 'raincoat'] },
      { text: 'ODD SOCKS', points: 12, aliases: ['socks', 'sock'] },
      { text: 'PHONE CHARGER', points: 9, aliases: ['charger', 'lead', 'cable'] },
      { text: 'GLASSES', points: 7, aliases: ['specs', 'spectacles'] },
      { text: 'TEASPOON', points: 5, aliases: ['spoon', 'mug', 'biro'] },
      { text: 'BIRO PEN', points: 5, aliases: ['pen', 'scissors'] },
    ],
  },
  {
    id: 'en_gb_q5',
    category: 'High Street',
    question: 'Name something you pop into the shops to buy and forget to get.',
    answers: [
      { text: 'MILK', points: 30, aliases: ['pint', 'dairy', 'semi skimmed'] },
      { text: 'BREAD', points: 22, aliases: ['loaf', 'toast', 'rolls'] },
      { text: 'EGGS', points: 14, aliases: ['egg'] },
      { text: 'TEA BAGS', points: 10, aliases: ['tea', 'pg tips', 'yorkshire tea'] },
      { text: 'BISCUITS', points: 8, aliases: ['digestives', 'hobnobs', 'cookies'] },
      { text: 'BUTTER', points: 6, aliases: ['margarine', 'spread'] },
      { text: 'TOILET ROLL', points: 5, aliases: ['loo roll', 'paper', 'tissue'] },
      { text: 'SUGAR', points: 5, aliases: ['coffee', 'salt'] },
    ],
  },
  {
    id: 'en_gb_q6',
    category: 'Holidays',
    question: 'Name something Brits always complain about on holiday.',
    answers: [
      { text: 'THE WEATHER', points: 32, aliases: ['rain', 'heat', 'too hot', 'cold'] },
      { text: 'FLIGHT DELAYS', points: 22, aliases: ['flight', 'airport', 'queue', 'delayed'] },
      { text: 'SUN LOUNGERS', points: 14, aliases: ['towels', 'lounger', 'pool'] },
      { text: 'FOOD QUALITY', points: 10, aliases: ['food', 'tea', 'breakfast'] },
      { text: 'PRICES', points: 8, aliases: ['cost', 'expensive', 'money'] },
      { text: 'NOISY GUESTS', points: 6, aliases: ['noise', 'loud', 'kids'] },
      { text: 'MOZZIES BUGS', points: 4, aliases: ['mosquito', 'bugs', 'insects'] },
      { text: 'NO GOOD TEA', points: 4, aliases: ['tea', 'kettle', 'milk'] },
    ],
  },
];

export const QUESTIONS_DE: SurveyQuestion[] = [
  {
    id: 'de_q1',
    category: 'Morgenroutine',
    question: 'Nennen Sie etwas, das Menschen sofort nach dem Aufwachen tun!',
    answers: [
      { text: 'HANDY CHECKEN', points: 28, aliases: ['handy', 'smartphone', 'nachrichten', 'whatsapp'] },
      { text: 'KAFFEE TRINKEN', points: 22, aliases: ['kaffee', 'tee', 'wasser', 'trinken'] },
      { text: 'INS BAD GEHEN', points: 16, aliases: ['bad', 'toilette', 'duschen', 'zähne putzen'] },
      { text: 'WECKER AUS', points: 11, aliases: ['wecker', 'schlummern', 'alarm'] },
      { text: 'STRECKEN', points: 8, aliases: ['gähnen', 'sport', 'dehnen'] },
      { text: 'BETT MACHEN', points: 6, aliases: ['bett', 'decke', 'kissen'] },
      { text: 'UHR SCHAUEN', points: 5, aliases: ['uhr', 'zeit'] },
      { text: 'FRÜHSTÜCKEN', points: 4, aliases: ['frühstück', 'brötchen', 'essen'] },
    ],
  },
  {
    id: 'de_q2',
    category: 'Deutsches Essen',
    question: 'Welches schnelle Essen kaufen Deutsche am liebsten unterwegs?',
    answers: [
      { text: 'DÖNER KEBAB', points: 34, aliases: ['döner', 'kebab', 'dürüm'] },
      { text: 'CURRYWURST', points: 22, aliases: ['wurst', 'bratwurst', 'pommes'] },
      { text: 'BRÖTCHEN', points: 14, aliases: ['bäcker', 'belegtes brötchen', 'brezel'] },
      { text: 'PIZZA', points: 10, aliases: ['pizzastück', 'italiener'] },
      { text: 'BURGER', points: 7, aliases: ['cheeseburger', 'mcdonalds'] },
      { text: 'BREZEL', points: 5, aliases: ['laugenbrezel', 'gebäck'] },
      { text: 'POMMES', points: 4, aliases: ['fritten', 'kartoffeln'] },
      { text: 'LEBERKÄSE', points: 4, aliases: ['semmel', 'fleischkäse'] },
    ],
  },
  {
    id: 'de_q3',
    category: 'Arbeit & Verkehr',
    question: 'Was ist die häufigste Ausrede, wenn jemand zu spät zur Arbeit kommt?',
    answers: [
      { text: 'STAU', points: 32, aliases: ['verkehr', 'autobahn', 'auto'] },
      { text: 'VERSCHLAFEN', points: 22, aliases: ['wecker', 'schlaf', 'müde'] },
      { text: 'BAHN VERSPÄTET', points: 16, aliases: ['bahn', 'zug', 'db', 'bus', 'u-bahn', 's-bahn'] },
      { text: 'SCHLECHT WETTER', points: 9, aliases: ['regen', 'schnee', 'wetter', 'eis'] },
      { text: 'KRANK', points: 7, aliases: ['arzt', 'erkältung', 'fieber'] },
      { text: 'SCHLÜSSEL WEG', points: 6, aliases: ['schlüssel', 'portemonnaie'] },
      { text: 'KINDER SCHULE', points: 4, aliases: ['kinder', 'kita', 'familie'] },
      { text: 'AUTOPANNE', points: 4, aliases: ['panne', 'reifen', 'tank leer'] },
    ],
  },
  {
    id: 'de_q4',
    category: 'Haushalt',
    question: 'Welcher Gegenstand verschwindet im Haushalt ständig spurlos?',
    answers: [
      { text: 'FERNBEDIENUNG', points: 28, aliases: ['tv', 'fernseher', 'drücker'] },
      { text: 'SCHLÜSSEL', points: 24, aliases: ['autoschlüssel', 'haustürschlüssel'] },
      { text: 'SOCKEN', points: 14, aliases: ['socke', 'strümpfe'] },
      { text: 'LADEKABEL', points: 11, aliases: ['kabel', 'ladegerät', 'handyladekabel'] },
      { text: 'KUGELSCHREIBER', points: 8, aliases: ['stift', 'kuli', 'bleistift'] },
      { text: 'BRILLE', points: 6, aliases: ['lesebrille', 'sonnenbrille'] },
      { text: 'SCHERE', points: 5, aliases: ['messer', 'klebeband'] },
      { text: 'FEUERZEUG', points: 4, aliases: ['kamm', 'lippenstift'] },
    ],
  },
  {
    id: 'de_q5',
    category: 'Wochenende',
    question: 'Was machen Deutsche am liebsten an einem sonnigen Sonntag?',
    answers: [
      { text: 'SPAZIEREN', points: 28, aliases: ['spaziergang', 'wandern', 'park', 'natur'] },
      { text: 'KAFFEE KUCHEN', points: 20, aliases: ['kuchen', 'kaffee', 'cafe', 'bäcker'] },
      { text: 'GRILLEN', points: 15, aliases: ['grill', 'bbq', 'garten'] },
      { text: 'AUSSCHLAFEN', points: 12, aliases: ['schlafen', 'bett', 'faulenzen'] },
      { text: 'FAMILIE TREFFEN', points: 9, aliases: ['familie', 'oma', 'freunde'] },
      { text: 'RADFAHREN', points: 7, aliases: ['fahrrad', 'rad', 'sport'] },
      { text: 'EIS ESSEN', points: 5, aliases: ['eis', 'eisdiele'] },
      { text: 'TATORT SCHAUEN', points: 4, aliases: ['fernsehen', 'tv', 'film'] },
    ],
  },
  {
    id: 'de_q6',
    category: 'Urlaub',
    question: 'Was nehmen Deutsche am häufigsten mit in den Sommerurlaub?',
    answers: [
      { text: 'SONNENCREME', points: 26, aliases: ['sonnenschutz', 'creme'] },
      { text: 'SONNENBRILLE', points: 20, aliases: ['brille'] },
      { text: 'BADETUCH', points: 15, aliases: ['handtuch', 'tuch', 'decke'] },
      { text: 'BADEHOSE', points: 12, aliases: ['bikini', 'badeanzug', 'schwimmzeug'] },
      { text: 'REISEPASS', points: 10, aliases: ['ausweis', 'pass', 'papiere'] },
      { text: 'BUCH', points: 7, aliases: ['bücher', 'zeitschrift'] },
      { text: 'KAMERA HANDY', points: 6, aliases: ['kamera', 'handy', 'foto'] },
      { text: 'FLIP FLOPS', points: 4, aliases: ['sandalen', 'schuhe', 'schlappen'] },
    ],
  },
];

export const QUESTIONS_PL: SurveyQuestion[] = [
  {
    id: 'pl_q1',
    category: 'Poranek',
    question: 'Co ludzie robią jako pierwszą rzecz zaraz po przebudzeniu?',
    answers: [
      { text: 'TELEFON', points: 28, aliases: ['sprawdzam telefon', 'komórka', 'smartfon'] },
      { text: 'KAWA', points: 22, aliases: ['piję kawę', 'herbata', 'woda', 'picie'] },
      { text: 'ŁAZIENKA', points: 16, aliases: ['toaleta', 'wc', 'mycie', 'zęby'] },
      { text: 'BUDZIK', points: 11, aliases: ['wyłączam budzik', 'drzemka', 'alarm'] },
      { text: 'PRZECIĄGANIE', points: 8, aliases: ['ziewanie', 'ćwiczenia', 'gimnastyka'] },
      { text: 'ŚCIELE ŁÓŻKO', points: 6, aliases: ['łóżko', 'pościel', 'kołdra'] },
      { text: 'ZEGAREK', points: 5, aliases: ['godzina', 'czas'] },
      { text: 'ŚNIADANIE', points: 4, aliases: ['jedzenie', 'kanapka'] },
    ],
  },
  {
    id: 'pl_q2',
    category: 'Kuchnia Polska',
    question: 'Jakie jest najpopularniejsze tradycyjne polskie danie?',
    answers: [
      { text: 'PIEROGI', points: 32, aliases: ['ruskie', 'pierogi ruskie'] },
      { text: 'SCHABOWY', points: 22, aliases: ['kotlet', 'kotlet schabowy', 'ziemniaki'] },
      { text: 'BIGOS', points: 14, aliases: ['kapusta'] },
      { text: 'ROSÓŁ', points: 11, aliases: ['zupa', 'pomidorowa'] },
      { text: 'ŻUREK', points: 8, aliases: ['żur', 'barszcz'] },
      { text: 'GOŁĄBKI', points: 6, aliases: ['kapusta z mięsem'] },
      { text: 'PLACKI ZIEMN', points: 4, aliases: ['placki', 'ziemniaczane'] },
      { text: 'KROKIETY', points: 3, aliases: ['barszcz z krokietem', 'naleśniki'] },
    ],
  },
  {
    id: 'pl_q3',
    category: 'Praca i Szkoła',
    question: 'Podaj najczęstszą wymówkę spóźnienia do pracy lub szkoły.',
    answers: [
      { text: 'KORKI', points: 32, aliases: ['korek', 'ruch', 'droga', 'miasto'] },
      { text: 'ZASPAŁEM', points: 22, aliases: ['budzik', 'sen', 'spać', 'zaspałam'] },
      { text: 'AUTOBUS SPÓŹN', points: 14, aliases: ['autobus', 'tramwaj', 'pociąg', 'mpk', 'pkp'] },
      { text: 'ZŁA POGODA', points: 10, aliases: ['deszcz', 'śnieg', 'mróz', 'pogoda'] },
      { text: 'CHOROBA', points: 7, aliases: ['lekarz', 'katar', 'gorączka'] },
      { text: 'KLUCZE', points: 6, aliases: ['zgubiłem klucze', 'portfel', 'dokumenty'] },
      { text: 'AWARIA AUTA', points: 5, aliases: ['auto', 'samochód', 'opona', 'guma'] },
      { text: 'DZIECI', points: 4, aliases: ['szkoła', 'przedszkole', 'rodzina'] },
    ],
  },
  {
    id: 'pl_q4',
    category: 'W Domu',
    question: 'Jaka rzecz najczęściej ginie w domu bez śladu?',
    answers: [
      { text: 'PILOT DO TV', points: 28, aliases: ['pilot', 'telewizor'] },
      { text: 'KLUCZE', points: 22, aliases: ['klucz', 'kluczyki'] },
      { text: 'SKARPETKI', points: 14, aliases: ['skarpetka', 'skarpety'] },
      { text: 'ŁADOWARKA', points: 12, aliases: ['kabel', 'przewód'] },
      { text: 'DŁUGOPIS', points: 9, aliases: ['pióro', 'ołówek'] },
      { text: 'OKULARY', points: 6, aliases: ['okulary do czytania'] },
      { text: 'NOŻYCZKI', points: 5, aliases: ['taśma', 'grzebień'] },
      { text: 'ZAPALNICZKA', points: 4, aliases: ['telefon'] },
    ],
  },
  {
    id: 'pl_q5',
    category: 'Zakupy',
    question: 'Co Polacy kupują w sklepie mimo że przyszli tylko po chleb?',
    answers: [
      { text: 'SŁODYCZE', points: 28, aliases: ['czekolada', 'batonik', 'ciastka', 'wafel'] },
      { text: 'MLEKO', points: 19, aliases: ['nabiał', 'jogurt', 'ser'] },
      { text: 'MASŁO', points: 14, aliases: ['margaryna', 'smarowidło'] },
      { text: 'NAPÓJ SOK', points: 11, aliases: ['cola', 'woda', 'sok', 'napój'] },
      { text: 'OWOCE', points: 9, aliases: ['banan', 'jabłko', 'warzywa'] },
      { text: 'CHIPSY', points: 8, aliases: ['przekąski', 'paluszki', 'orzeszki'] },
      { text: 'KAWA HERBATA', points: 6, aliases: ['kawa', 'herbata'] },
      { text: 'WĘDLINA', points: 5, aliases: ['szynka', 'kiełbasa', 'jajka'] },
    ],
  },
  {
    id: 'pl_q6',
    category: 'Weekend',
    question: 'Co ludzie najchętniej robią w wolny słoneczny weekend?',
    answers: [
      { text: 'SPACER', points: 26, aliases: ['park', 'las', 'wycieczka'] },
      { text: 'GRILL', points: 22, aliases: ['ognisko', 'działka', 'ogród'] },
      { text: 'SPANIE', points: 15, aliases: ['odpoczynek', 'leżenie', 'drzemka'] },
      { text: 'RODZINA', points: 12, aliases: ['znajomi', 'goście', 'spotkanie'] },
      { text: 'ROWER', points: 9, aliases: ['sport', 'bieganie'] },
      { text: 'KINO FILM', points: 6, aliases: ['film', 'netflix', 'serial', 'kino'] },
      { text: 'ZAKUPY', points: 5, aliases: ['galeria', 'sklep'] },
      { text: 'PLAŻA JEZIORO', points: 5, aliases: ['jezioro', 'morze', 'woda', 'basen'] },
    ],
  },
];

export const FAST_MONEY_EN_US: FastMoneySet[] = [
  {
    id: 'fm_en_us_1',
    title: 'Set 1 — American Classic',
    questions: [
      {
        id: 'fm_en_us_1_1',
        question: 'Name a hot drink people love on a cold winter day.',
        answers: [
          { text: 'HOT COCOA', points: 36, aliases: ['chocolate', 'cocoa', 'hot chocolate'] },
          { text: 'COFFEE', points: 34, aliases: ['latte', 'espresso'] },
          { text: 'TEA', points: 16, aliases: ['green tea', 'chai'] },
          { text: 'APPLE CIDER', points: 10, aliases: ['cider'] },
          { text: 'SOUP', points: 4, aliases: ['broth'] },
        ],
      },
      {
        id: 'fm_en_us_1_2',
        question: 'Name a big US city famous for tourism.',
        answers: [
          { text: 'NEW YORK', points: 42, aliases: ['nyc', 'manhattan'] },
          { text: 'LOS ANGELES', points: 20, aliases: ['la', 'hollywood'] },
          { text: 'LAS VEGAS', points: 16, aliases: ['vegas'] },
          { text: 'CHICAGO', points: 12 },
          { text: 'MIAMI', points: 10, aliases: ['orlando'] },
        ],
      },
      {
        id: 'fm_en_us_1_3',
        question: 'How many hours of sleep should adults get every night?',
        answers: [
          { text: '8 HOURS', points: 48, aliases: ['8', 'eight'] },
          { text: '7 HOURS', points: 28, aliases: ['7', 'seven'] },
          { text: '6 HOURS', points: 14, aliases: ['6', 'six'] },
          { text: '9 HOURS', points: 6, aliases: ['9', 'nine'] },
          { text: '5 HOURS', points: 4, aliases: ['5', 'five'] },
        ],
      },
      {
        id: 'fm_en_us_1_4',
        question: 'Name a yellow fruit.',
        answers: [
          { text: 'BANANA', points: 54 },
          { text: 'LEMON', points: 22 },
          { text: 'PINEAPPLE', points: 12 },
          { text: 'MANGO', points: 8 },
          { text: 'GRAPEFRUIT', points: 4 },
        ],
      },
      {
        id: 'fm_en_us_1_5',
        question: 'Name the most popular color for a car.',
        answers: [
          { text: 'BLACK', points: 34 },
          { text: 'WHITE', points: 30 },
          { text: 'SILVER', points: 18, aliases: ['gray', 'grey'] },
          { text: 'RED', points: 12 },
          { text: 'BLUE', points: 6 },
        ],
      },
    ],
  },
];

export const FAST_MONEY_EN_GB: FastMoneySet[] = [
  {
    id: 'fm_en_gb_1',
    title: 'Set 1 — British Classic',
    questions: [
      {
        id: 'fm_en_gb_1_1',
        question: 'Name a favourite hot drink on a rainy British afternoon.',
        answers: [
          { text: 'TEA', points: 48, aliases: ['cuppa', 'builders tea', 'brew'] },
          { text: 'COFFEE', points: 28, aliases: ['latte'] },
          { text: 'HOT CHOC', points: 14, aliases: ['hot chocolate', 'cocoa'] },
          { text: 'BOVRIL', points: 6, aliases: ['soup'] },
          { text: 'LEMONADE', points: 4, aliases: ['mulled wine'] },
        ],
      },
      {
        id: 'fm_en_gb_1_2',
        question: 'Name a UK city tourists love to visit.',
        answers: [
          { text: 'LONDON', points: 48 },
          { text: 'EDINBURGH', points: 20 },
          { text: 'MANCHESTER', points: 12 },
          { text: 'BATH', points: 10, aliases: ['york', 'oxford'] },
          { text: 'LIVERPOOL', points: 10 },
        ],
      },
      {
        id: 'fm_en_gb_1_3',
        question: 'Name a biscuit people dunk in tea.',
        answers: [
          { text: 'DIGESTIVE', points: 40, aliases: ['chocolate digestive'] },
          { text: 'RICH TEA', points: 24 },
          { text: 'HOBNOB', points: 16 },
          { text: 'BOURBON', points: 12 },
          { text: 'CUSTARD CR', points: 8, aliases: ['custard cream', 'shortbread'] },
        ],
      },
      {
        id: 'fm_en_gb_1_4',
        question: 'Name a yellow fruit.',
        answers: [
          { text: 'BANANA', points: 52 },
          { text: 'LEMON', points: 24 },
          { text: 'PINEAPPLE', points: 12 },
          { text: 'MANGO', points: 8 },
          { text: 'MELON', points: 4 },
        ],
      },
      {
        id: 'fm_en_gb_1_5',
        question: 'Name the day of the week everyone waits for.',
        answers: [
          { text: 'FRIDAY', points: 44 },
          { text: 'SATURDAY', points: 36 },
          { text: 'SUNDAY', points: 14 },
          { text: 'THURSDAY', points: 4 },
          { text: 'MONDAY', points: 2 },
        ],
      },
    ],
  },
];

export const FAST_MONEY_DE: FastMoneySet[] = [
  {
    id: 'fm_de_1',
    title: 'Set 1 — Familienduell Klassik',
    questions: [
      {
        id: 'fm_de_1_1',
        question: 'Nennen Sie ein beliebtes Heißgetränk an einem kalten Tag!',
        answers: [
          { text: 'KAFFEE', points: 40, aliases: ['espresso', 'cappuccino'] },
          { text: 'TEE', points: 30, aliases: ['kräutertee', 'schwarztee'] },
          { text: 'KAKAO', points: 16, aliases: ['heiße schokolade'] },
          { text: 'GLÜHWEIN', points: 10, aliases: ['punsch'] },
          { text: 'MILCH', points: 4, aliases: ['heiße milch'] },
        ],
      },
      {
        id: 'fm_de_1_2',
        question: 'Nennen Sie eine große deutsche Stadt!',
        answers: [
          { text: 'BERLIN', points: 38 },
          { text: 'HAMBURG', points: 22 },
          { text: 'MÜNCHEN', points: 20, aliases: ['muenchen'] },
          { text: 'KÖLN', points: 12, aliases: ['koeln'] },
          { text: 'FRANKFURT', points: 8 },
        ],
      },
      {
        id: 'fm_de_1_3',
        question: 'Wie viele Stunden schlafen Erwachsene idealerweise?',
        answers: [
          { text: '8 STUNDEN', points: 46, aliases: ['8', 'acht'] },
          { text: '7 STUNDEN', points: 28, aliases: ['7', 'sieben'] },
          { text: '6 STUNDEN', points: 14, aliases: ['6', 'sechs'] },
          { text: '9 STUNDEN', points: 8, aliases: ['9', 'neun'] },
          { text: '5 STUNDEN', points: 4, aliases: ['5', 'fünf'] },
        ],
      },
      {
        id: 'fm_de_1_4',
        question: 'Nennen Sie eine gelbe Frucht!',
        answers: [
          { text: 'BANANE', points: 52 },
          { text: 'ZITRONE', points: 24 },
          { text: 'ANANAS', points: 12 },
          { text: 'MANGO', points: 8 },
          { text: 'MELONE', points: 4 },
        ],
      },
      {
        id: 'fm_de_1_5',
        question: 'Nennen Sie eine typische Autofarbe in Deutschland!',
        answers: [
          { text: 'SCHWARZ', points: 36 },
          { text: 'SILBER', points: 24, aliases: ['grau'] },
          { text: 'WEISS', points: 22, aliases: ['weiß'] },
          { text: 'ROT', points: 10 },
          { text: 'BLAU', points: 8 },
        ],
      },
    ],
  },
];

export const FAST_MONEY_PL: FastMoneySet[] = [
  {
    id: 'fm_pl_1',
    title: 'Set 1 — Klasyk Familiada',
    questions: [
      {
        id: 'fm_pl_1_1',
        question: 'Podaj gorący napój na chłodny dzień!',
        answers: [
          { text: 'HERBATA', points: 40, aliases: ['herbatka'] },
          { text: 'KAWA', points: 34, aliases: ['espresso'] },
          { text: 'KAKAO', points: 14, aliases: ['czekolada'] },
          { text: 'GRZANIEC', points: 8, aliases: ['wino grzane'] },
          { text: 'MLEKO', points: 4, aliases: ['ciepłe mleko'] },
        ],
      },
      {
        id: 'fm_pl_1_2',
        question: 'Podaj duże polskie miasto turystyczne!',
        answers: [
          { text: 'WARSZAWA', points: 34 },
          { text: 'KRAKÓW', points: 32, aliases: ['krakow'] },
          { text: 'GDAŃSK', points: 16, aliases: ['gdansk'] },
          { text: 'WROCŁAW', points: 12, aliases: ['wroclaw'] },
          { text: 'POZNAŃ', points: 6, aliases: ['poznan'] },
        ],
      },
      {
        id: 'fm_pl_1_3',
        question: 'Ile godzin snu potrzebuje dorosły człowiek?',
        answers: [
          { text: '8 GODZIN', points: 48, aliases: ['8', 'osiem'] },
          { text: '7 GODZIN', points: 26, aliases: ['7', 'siedem'] },
          { text: '6 GODZIN', points: 14, aliases: ['6', 'sześć'] },
          { text: '9 GODZIN', points: 8, aliases: ['9', 'dziewięć'] },
          { text: '5 GODZIN', points: 4, aliases: ['5', 'pięć'] },
        ],
      },
      {
        id: 'fm_pl_1_4',
        question: 'Podaj żółty owoc!',
        answers: [
          { text: 'BANAN', points: 52 },
          { text: 'CYTRYNA', points: 24 },
          { text: 'ANANAS', points: 12 },
          { text: 'MANGO', points: 8 },
          { text: 'MELON', points: 4 },
        ],
      },
      {
        id: 'fm_pl_1_5',
        question: 'Podaj najpopularniejszy kolor samochodu!',
        answers: [
          { text: 'CZARNY', points: 34 },
          { text: 'SREBRNY', points: 26, aliases: ['szary'] },
          { text: 'BIAŁY', points: 22, aliases: ['bialy'] },
          { text: 'CZERWONY', points: 10 },
          { text: 'NIEBIESKI', points: 8 },
        ],
      },
    ],
  },
];

export const QUESTIONS_BY_LANGUAGE: Record<BoardLanguage, SurveyQuestion[]> = {
  id: DEFAULT_QUESTIONS,
  'en-US': QUESTIONS_EN_US,
  'en-GB': QUESTIONS_EN_GB,
  de: QUESTIONS_DE,
  pl: QUESTIONS_PL,
  ban: QUESTIONS_BAN,
  btk: QUESTIONS_BTK,
  jv: QUESTIONS_JV,
  su: QUESTIONS_SU,
  min: QUESTIONS_MIN,
};

export const FAST_MONEY_BY_LANGUAGE: Record<BoardLanguage, FastMoneySet[]> = {
  id: DEFAULT_FAST_MONEY_SETS,
  'en-US': FAST_MONEY_EN_US,
  'en-GB': FAST_MONEY_EN_GB,
  de: FAST_MONEY_DE,
  pl: FAST_MONEY_PL,
  ban: FAST_MONEY_BAN,
  btk: FAST_MONEY_BTK,
  jv: FAST_MONEY_JV,
  su: FAST_MONEY_SU,
  min: FAST_MONEY_MIN,
};

export function getQuestionsForLanguage(lang?: BoardLanguage | string): SurveyQuestion[] {
  const norm = normalizeBoardLanguage(lang);
  return QUESTIONS_BY_LANGUAGE[norm] ?? DEFAULT_QUESTIONS;
}

export function getFastMoneySetsForLanguage(lang?: BoardLanguage | string): FastMoneySet[] {
  const norm = normalizeBoardLanguage(lang);
  return FAST_MONEY_BY_LANGUAGE[norm] ?? DEFAULT_FAST_MONEY_SETS;
}
