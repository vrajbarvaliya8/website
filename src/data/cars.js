// VELOCITY vehicle dataset — published manufacturer figures, rounded sensibly.
// Images: verified Unsplash photo IDs (all returned HTTP 200).
const u = (id, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`
const INT1 = u('1511919884226-fd3cad34687c')
const INT2 = u('1493238792000-8113da705763')

export const CARS = [
  {
    id: 'mercedes-amg-gt-63',
    brand: 'Mercedes-AMG', model: 'GT 63', year: 2024, priceUSD: 136000, priceLabel: '$136,000',
    hp: 577, torqueNm: 800, topSpeedKmh: 315, zeroTo100: 3.2,
    engine: '4.0L twin-turbo V8 biturbo', transmission: '9-speed automatic', drivetrain: 'AWD',
    fuel: 'Petrol', bodyType: 'Sports Car', category: 'Sports Car', badge: 'Flagship',
    image: u('1605559424843-9e4c228bf1c2'),
    gallery: [u('1605559424843-9e4c228bf1c2'), INT1, INT2],
    description:
      'The AMG GT 63 pairs a handcrafted 4.0-litre twin-turbo V8 with 4MATIC+ all-wheel drive and a cabin trimmed in Nappa leather and carbon fibre. It is Affalterbach at its most complete — a grand tourer with the heart of a supercar.',
  },
  {
    id: 'bmw-m4-competition',
    brand: 'BMW', model: 'M4 Competition', year: 2024, priceUSD: 79000, priceLabel: '$79,000',
    hp: 510, torqueNm: 650, topSpeedKmh: 290, zeroTo100: 3.5,
    engine: '3.0L twin-turbo inline-6 (S58)', transmission: '8-speed automatic', drivetrain: 'RWD',
    fuel: 'Petrol', bodyType: 'Sports Car', category: 'Sports Car', badge: 'M Power',
    image: u('1555215695-3004980ad54e'),
    gallery: [u('1555215695-3004980ad54e'), u('1580273916550-e323be2ae537'), INT1],
    description:
      'The M4 Competition is BMW M distilled: a 510 hp S58 straight-six, near-perfect balance and a chassis tuned for the Nürburgring yet civilised enough for the daily drive. Few cars blend speed and usability this well.',
  },
  {
    id: 'porsche-911-gt3-rs',
    brand: 'Porsche', model: '911 GT3 RS', year: 2024, priceUSD: 241000, priceLabel: '$241,000',
    hp: 518, torqueNm: 465, topSpeedKmh: 296, zeroTo100: 3.2,
    engine: '4.0L naturally aspirated flat-6', transmission: '7-speed PDK', drivetrain: 'RWD',
    fuel: 'Petrol', bodyType: 'Sports Car', category: 'Sports Car', badge: 'Track Weapon',
    image: u('1503376780353-7e6692767b70'),
    gallery: [u('1503376780353-7e6692767b70'), u('1502877338535-766e1452684a'), INT2],
    description:
      'A road-legal race car with a 9,000 rpm naturally aspirated flat-six and a DRS wing borrowed from motorsport. The GT3 RS is the purest expression of Porsche engineering — precision, feedback and noise, in that order.',
  },
  {
    id: 'lamborghini-revuelto',
    brand: 'Lamborghini', model: 'Revuelto', year: 2024, priceUSD: 608000, priceLabel: '$608,000',
    hp: 1015, torqueNm: 725, topSpeedKmh: 350, zeroTo100: 2.5,
    engine: '6.5L V12 plug-in hybrid', transmission: '8-speed dual-clutch', drivetrain: 'AWD',
    fuel: 'Hybrid', bodyType: 'Hypercar', category: 'Hypercars', badge: 'V12 Flagship',
    image: u('1544636331-e26879cd4d9b'),
    gallery: [u('1544636331-e26879cd4d9b'), u('1542362567-b07e54358753'), INT1],
    description:
      'The Revuelto is Lamborghini’s first V12 plug-in hybrid — 1,015 hp from a screaming 6.5-litre V12 and three electric motors. It is the most powerful series Lamborghini ever built, and it still sounds like Sant’Agata.',
  },
  {
    id: 'ferrari-296-gtb',
    brand: 'Ferrari', model: '296 GTB', year: 2024, priceUSD: 342000, priceLabel: '$342,000',
    hp: 819, torqueNm: 740, topSpeedKmh: 330, zeroTo100: 2.9,
    engine: '3.0L twin-turbo V6 plug-in hybrid', transmission: '8-speed dual-clutch', drivetrain: 'RWD',
    fuel: 'Hybrid', bodyType: 'Supercar', category: 'Supercars', badge: 'Hybrid V6',
    image: u('1592198084033-aade902d1aae'),
    gallery: [u('1592198084033-aade902d1aae'), u('1583121274602-3e2820c69888'), INT2],
    description:
      'The 296 GTB proves a V6 can be a true Ferrari. Its hybrid twin-turbo six revs with genuine Maranello character while delivering 819 hp — a compact, jewel-like berlinetta that rewards every corner.',
  },
  {
    id: 'rolls-royce-spectre',
    brand: 'Rolls-Royce', model: 'Spectre', year: 2024, priceUSD: 420000, priceLabel: '$420,000',
    hp: 584, torqueNm: 900, topSpeedKmh: 250, zeroTo100: 4.4,
    engine: 'Dual-motor electric (102 kWh)', transmission: 'Single-speed', drivetrain: 'AWD',
    fuel: 'Electric', bodyType: 'Grand Tourer', category: 'Electric Luxury', badge: 'Electric',
    image: u('1618843479313-40f8afb4b4d8'),
    gallery: [u('1618843479313-40f8afb4b4d8'), u('1614200187524-dc4b892acf16'), INT1],
    description:
      'Spectre is Rolls-Royce’s first electric motor car — a silent, effortless grand tourer with a starlit headliner, hand-finished wood and the famous magic carpet ride, now delivered without a drop of petrol.',
  },
  {
    id: 'bentley-continental-gt-speed',
    brand: 'Bentley', model: 'Continental GT Speed', year: 2025, priceUSD: 302000, priceLabel: '$302,000',
    hp: 771, torqueNm: 1000, topSpeedKmh: 335, zeroTo100: 3.5,
    engine: '4.0L twin-turbo V8 plug-in hybrid', transmission: '8-speed dual-clutch', drivetrain: 'AWD',
    fuel: 'Hybrid', bodyType: 'Grand Tourer', category: 'Grand Tourers', badge: 'Flagship',
    image: u('1563720223185-11003d516935'),
    gallery: [u('1563720223185-11003d516935'), u('1617531653332-bd46c24f2068'), INT2],
    description:
      'The fourth-generation Continental GT Speed is the most powerful Bentley road car ever, pairing a twin-turbo V8 with electric torque for 771 hp. Hand-stitched leather, rotating displays and effortless pace define it.',
  },
  {
    id: 'mclaren-750s',
    brand: 'McLaren', model: '750S', year: 2024, priceUSD: 324000, priceLabel: '$324,000',
    hp: 740, torqueNm: 800, topSpeedKmh: 332, zeroTo100: 2.8,
    engine: '4.0L twin-turbo V8 (M840T)', transmission: '7-speed dual-clutch', drivetrain: 'RWD',
    fuel: 'Petrol', bodyType: 'Supercar', category: 'Supercars', badge: 'Lightweight',
    image: u('1621135802920-133df287f89c'),
    gallery: [u('1621135802920-133df287f89c'), u('1552519507-da3b142c6e3d'), INT1],
    description:
      'The 750S is McLaren’s lightest and most powerful series supercar — a carbon-fibre monocoque, 740 hp and steering feel that remains the benchmark of the segment. It is Woking’s obsession with weight, made visible.',
  },
  {
    id: 'audi-rs-7',
    brand: 'Audi', model: 'RS 7', year: 2024, priceUSD: 127000, priceLabel: '$127,000',
    hp: 591, torqueNm: 800, topSpeedKmh: 305, zeroTo100: 3.3,
    engine: '4.0L twin-turbo V8 (TFSI)', transmission: '8-speed automatic', drivetrain: 'AWD',
    fuel: 'Petrol', bodyType: 'Luxury Sedan', category: 'Luxury Sedans', badge: 'Sportback',
    image: u('1603584173870-7f23fdae1b7a'),
    gallery: [u('1603584173870-7f23fdae1b7a'), u('1606664515524-ed2f786a0bd6'), INT2],
    description:
      'The RS 7 is a five-door coupe with a 591 hp twin-turbo V8 and quattro grip — a family car that will outrun most supercars while carrying four adults in Valcona leather comfort.',
  },
  {
    id: 'aston-martin-db12',
    brand: 'Aston Martin', model: 'DB12', year: 2024, priceUSD: 248000, priceLabel: '$248,000',
    hp: 671, torqueNm: 800, topSpeedKmh: 325, zeroTo100: 3.5,
    engine: '4.0L twin-turbo V8', transmission: '8-speed automatic', drivetrain: 'RWD',
    fuel: 'Petrol', bodyType: 'Grand Tourer', category: 'Grand Tourers', badge: 'Super Tourer',
    image: u('1502877338535-766e1452684a'),
    gallery: [u('1502877338535-766e1452684a'), u('1494905998402-395d579af36f'), INT1],
    description:
      'Aston Martin calls the DB12 the world’s first Super Tourer. A 671 hp twin-turbo V8, a handcrafted cabin and Gaydon’s most complete chassis make it both a grand tourer and a genuine sports car.',
  },
  {
    id: 'volvo-s90-recharge',
    brand: 'Volvo', model: 'S90 Recharge', year: 2024, priceUSD: 66000, priceLabel: '$66,000',
    hp: 455, torqueNm: 709, topSpeedKmh: 180, zeroTo100: 4.8,
    engine: '2.0L turbo + supercharged plug-in hybrid', transmission: '8-speed automatic', drivetrain: 'AWD',
    fuel: 'Hybrid', bodyType: 'Luxury Sedan', category: 'Luxury Sedans', badge: 'Scandinavian',
    image: u('1549317661-bd32c8ce0db2'),
    gallery: [u('1549317661-bd32c8ce0db2'), u('1617531653332-bd46c24f2068'), INT2],
    description:
      'The S90 Recharge is Scandinavian luxury at its calmest — a 455 hp plug-in hybrid flagship with a minimalist cabin, Google built-in and safety technology that remains the industry’s reference point.',
  },
  {
    id: 'mercedes-benz-s-580',
    brand: 'Mercedes-Benz', model: 'S 580 4MATIC', year: 2024, priceUSD: 117000, priceLabel: '$117,000',
    hp: 496, torqueNm: 700, topSpeedKmh: 250, zeroTo100: 4.4,
    engine: '4.0L V8 biturbo mild-hybrid', transmission: '9-speed automatic', drivetrain: 'AWD',
    fuel: 'Petrol', bodyType: 'Luxury Sedan', category: 'Luxury Sedans', badge: 'Flagship',
    image: u('1617531653332-bd46c24f2068'),
    gallery: [u('1617531653332-bd46c24f2068'), u('1549317661-bd32c8ce0db2'), INT1],
    description:
      'The S-Class remains the benchmark luxury saloon. The S 580 pairs a silken V8 with rear-axle steering, executive rear seats and a cabin that is closer to a private lounge than a car interior.',
  },
  {
    id: 'bugatti-chiron-super-sport',
    brand: 'Bugatti', model: 'Chiron Super Sport', year: 2024, priceUSD: 3900000, priceLabel: '$3,900,000',
    hp: 1578, torqueNm: 1600, topSpeedKmh: 440, zeroTo100: 2.4,
    engine: '8.0L quad-turbo W16', transmission: '7-speed dual-clutch', drivetrain: 'AWD',
    fuel: 'Petrol', bodyType: 'Hypercar', category: 'Hypercars', badge: 'W16 Legend',
    image: u('1542362567-b07e54358753'),
    gallery: [u('1542362567-b07e54358753'), u('1544636331-e26879cd4d9b'), INT1],
    description:
      'The Chiron Super Sport is the final evolution of Bugatti’s quad-turbo W16 — 1,578 hp and a top speed beyond 440 km/h, delivered with the refinement of a luxury limousine. The end of an era, at full throttle.',
  },
  {
    id: 'rimac-nevera',
    brand: 'Rimac', model: 'Nevera', year: 2024, priceUSD: 2200000, priceLabel: '$2,200,000',
    hp: 1914, torqueNm: 2360, topSpeedKmh: 412, zeroTo100: 1.9,
    engine: 'Quad-motor electric (120 kWh)', transmission: 'Single-speed', drivetrain: 'AWD',
    fuel: 'Electric', bodyType: 'Hypercar', category: 'Electric Luxury', badge: 'Electric',
    image: u('1552519507-da3b142c6e3d'),
    gallery: [u('1552519507-da3b142c6e3d'), u('1621135802920-133df287f89c'), INT2],
    description:
      'The Nevera is the fastest-accelerating production car ever built — 1,914 hp from four electric motors and a 0–100 km/h sprint in under two seconds, wrapped in a carbon monocoque from Croatia.',
  },
  {
    id: 'koenigsegg-jesko',
    brand: 'Koenigsegg', model: 'Jesko', year: 2024, priceUSD: 3000000, priceLabel: '$3,000,000',
    hp: 1600, torqueNm: 1500, topSpeedKmh: 480, zeroTo100: 2.5,
    engine: '5.0L twin-turbo V8 (E85: 1,600 hp)', transmission: '9-speed Light Speed', drivetrain: 'RWD',
    fuel: 'Petrol', bodyType: 'Hypercar', category: 'Hypercars', badge: 'Track Hypercar',
    image: u('1580273916550-e323be2ae537'),
    gallery: [u('1580273916550-e323be2ae537'), u('1503376780353-7e6692767b70'), INT1],
    description:
      'Named for Christian von Koenigsegg’s father, the Jesko is a 1,600 hp track weapon with a nine-speed multi-clutch gearbox and active aerodynamics generating over 1,400 kg of downforce.',
  },
  {
    id: 'pagani-utopia',
    brand: 'Pagani', model: 'Utopia', year: 2024, priceUSD: 2500000, priceLabel: '$2,500,000',
    hp: 864, torqueNm: 1100, topSpeedKmh: 350, zeroTo100: 3.0,
    engine: '6.0L twin-turbo V12 (AMG)', transmission: '7-speed manual / automated', drivetrain: 'RWD',
    fuel: 'Petrol', bodyType: 'Hypercar', category: 'Hypercars', badge: 'Handcrafted',
    image: u('1494905998402-395d579af36f'),
    gallery: [u('1494905998402-395d579af36f'), u('1502877338535-766e1452684a'), INT2],
    description:
      'The Utopia is Pagani’s third masterpiece — an 864 hp AMG V12, a gated manual option and a cabin that is closer to haute horlogerie than automotive trim. Only 99 coupés will ever be built.',
  },
  {
    id: 'maserati-mc20',
    brand: 'Maserati', model: 'MC20', year: 2024, priceUSD: 212000, priceLabel: '$212,000',
    hp: 621, torqueNm: 730, topSpeedKmh: 325, zeroTo100: 2.9,
    engine: '3.0L twin-turbo V6 (Nettuno)', transmission: '8-speed dual-clutch', drivetrain: 'RWD',
    fuel: 'Petrol', bodyType: 'Supercar', category: 'Supercars', badge: 'Nettuno V6',
    image: u('1553440569-bcc63803a83d'),
    gallery: [u('1553440569-bcc63803a83d'), u('1592198084033-aade902d1aae'), INT1],
    description:
      'The MC20 marks Maserati’s return to supercars, with a 621 hp Nettuno V6 derived from Formula 1 pre-chamber technology, a carbon tub and butterfly doors. Modena is back.',
  },
  {
    id: 'lamborghini-huracan-tecnica',
    brand: 'Lamborghini', model: 'Huracán Tecnica', year: 2024, priceUSD: 239000, priceLabel: '$239,000',
    hp: 631, torqueNm: 565, topSpeedKmh: 325, zeroTo100: 3.2,
    engine: '5.2L naturally aspirated V10', transmission: '7-speed dual-clutch', drivetrain: 'RWD',
    fuel: 'Petrol', bodyType: 'Supercar', category: 'Supercars', badge: 'V10',
    image: u('1503736334956-4c8f8e92946d'),
    gallery: [u('1503736334956-4c8f8e92946d'), u('1544636331-e26879cd4d9b'), INT2],
    description:
      'The Huracán Tecnica distils the V10 Lamborghini into its sharpest road form — rear-wheel drive, rear-wheel steering and a naturally aspirated engine that sings to 8,000 rpm.',
  },
  {
    id: 'ferrari-roma',
    brand: 'Ferrari', model: 'Roma', year: 2024, priceUSD: 247000, priceLabel: '$247,000',
    hp: 612, torqueNm: 760, topSpeedKmh: 320, zeroTo100: 3.4,
    engine: '3.9L twin-turbo V8', transmission: '8-speed dual-clutch', drivetrain: 'RWD',
    fuel: 'Petrol', bodyType: 'Grand Tourer', category: 'Grand Tourers', badge: 'La Nuova Dolce Vita',
    image: u('1583121274602-3e2820c69888'),
    gallery: [u('1583121274602-3e2820c69888'), u('1592198084033-aade902d1aae'), INT1],
    description:
      'Inspired by 1960s Rome, the Roma is Ferrari’s most elegant modern coupé — a 612 hp front-engine V8 grand tourer with timeless proportions and a cabin of quiet, tailored luxury.',
  },
  {
    id: 'porsche-taycan-turbo-gt',
    brand: 'Porsche', model: 'Taycan Turbo GT', year: 2024, priceUSD: 230000, priceLabel: '$230,000',
    hp: 1019, torqueNm: 1340, topSpeedKmh: 305, zeroTo100: 2.3,
    engine: 'Dual-motor electric (105 kWh)', transmission: '2-speed / single-speed', drivetrain: 'AWD',
    fuel: 'Electric', bodyType: 'Luxury Sedan', category: 'Electric Luxury', badge: 'Electric',
    image: u('1614200187524-dc4b892acf16'),
    gallery: [u('1614200187524-dc4b892acf16'), u('1618843479313-40f8afb4b4d8'), INT2],
    description:
      'The Taycan Turbo GT is Porsche’s most powerful production car — over 1,000 hp with launch control, a Nürburgring lap record for electric sedans, and handling that feels unmistakably Porsche.',
  },
  {
    id: 'lucid-air-sapphire',
    brand: 'Lucid', model: 'Air Sapphire', year: 2024, priceUSD: 249000, priceLabel: '$249,000',
    hp: 1234, torqueNm: 1939, topSpeedKmh: 330, zeroTo100: 1.9,
    engine: 'Tri-motor electric (118 kWh)', transmission: 'Single-speed', drivetrain: 'AWD',
    fuel: 'Electric', bodyType: 'Luxury Sedan', category: 'Electric Luxury', badge: 'Electric',
    image: u('1606664515524-ed2f786a0bd6'),
    gallery: [u('1606664515524-ed2f786a0bd6'), u('1603584173870-7f23fdae1b7a'), INT1],
    description:
      'The Air Sapphire is the world’s first electric super-sedan: 1,234 hp, tri-motor torque vectoring and a 0–100 km/h time of 1.9 seconds, inside a limousine-quiet cabin with over 600 km of range.',
  },
  {
    id: 'mercedes-amg-g-63',
    brand: 'Mercedes-AMG', model: 'G 63', year: 2024, priceUSD: 183000, priceLabel: '$183,000',
    hp: 577, torqueNm: 850, topSpeedKmh: 240, zeroTo100: 4.3,
    engine: '4.0L twin-turbo V8 biturbo', transmission: '9-speed automatic', drivetrain: 'AWD',
    fuel: 'Petrol', bodyType: 'Performance SUV', category: 'Performance SUVs', badge: 'Icon',
    image: u('1571607388263-1044f9ea01dd'),
    gallery: [u('1571607388263-1044f9ea01dd'), u('1605559424843-9e4c228bf1c2'), INT2],
    description:
      'The G 63 is an icon that refuses to age gracefully — a hand-built AMG V8 in a hand-built box, with three locking differentials, a side-exit exhaust and more presence than anything else on the road.',
  },
  {
    id: 'range-rover-autobiography',
    brand: 'Land Rover', model: 'Range Rover Autobiography', year: 2024, priceUSD: 148000, priceLabel: '$148,000',
    hp: 523, torqueNm: 750, topSpeedKmh: 250, zeroTo100: 4.6,
    engine: '4.4L twin-turbo V8', transmission: '8-speed automatic', drivetrain: 'AWD',
    fuel: 'Petrol', bodyType: 'Luxury SUV', category: 'Luxury SUVs', badge: 'Flagship',
    image: u('1607853202273-797f1c22a38e'),
    gallery: [u('1607853202273-797f1c22a38e'), u('1549317661-bd32c8ce0db2'), INT1],
    description:
      'The Range Rover Autobiography remains the original luxury SUV — a 523 hp twin-turbo V8, executive rear seats, and the ability to cross a desert in the morning and arrive at the opera in the evening.',
  },
  {
    id: 'lotus-emira',
    brand: 'Lotus', model: 'Emira', year: 2024, priceUSD: 95000, priceLabel: '$95,000',
    hp: 400, torqueNm: 420, topSpeedKmh: 290, zeroTo100: 4.3,
    engine: '2.0L turbo inline-4 (AMG) / 3.5L V6', transmission: '8-speed dual-clutch / 6-speed manual', drivetrain: 'RWD',
    fuel: 'Petrol', bodyType: 'Sports Car', category: 'Sports Cars', badge: 'Last of its Kind',
    image: u('1617814076367-b759c7d7e738'),
    gallery: [u('1617814076367-b759c7d7e738'), u('1552519507-da3b142c6e3d'), INT2],
    description:
      'The Emira is the last petrol-powered Lotus — a mid-engine sports car with supercar looks, Hethel handling purity and a choice of AMG turbo four or supercharged V6, with a proper manual gearbox.',
  },
]

export const CORE_IDS = [
  'mercedes-amg-gt-63', 'bmw-m4-competition', 'porsche-911-gt3-rs', 'lamborghini-revuelto',
  'ferrari-296-gtb', 'rolls-royce-spectre', 'bentley-continental-gt-speed', 'mclaren-750s',
  'audi-rs-7', 'aston-martin-db12', 'volvo-s90-recharge', 'mercedes-benz-s-580',
]

export const getCar = (id) => CARS.find((c) => c.id === id)
export const BRANDS = [...new Set(CARS.map((c) => c.brand))].sort()
export const CATEGORIES = ['Hypercars', 'Supercars', 'Luxury Sedans', 'Sports Cars', 'Grand Tourers', 'Luxury SUVs', 'Electric Luxury', 'Performance SUVs', 'Classic Icons']
export const BODY_TYPES = [...new Set(CARS.map((c) => c.bodyType))].sort()
export const FUELS = [...new Set(CARS.map((c) => c.fuel))].sort()
