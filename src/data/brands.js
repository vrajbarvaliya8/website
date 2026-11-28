export const BRAND_GROUPS = [
  {
    group: 'German Engineering',
    tagline: 'Precision, power and autobahn-bred discipline.',
    brands: [
      { name: 'Mercedes-Benz', desc: 'The inventor of the automobile — luxury saloons and the S-Class benchmark.', signature: 'S 580 4MATIC', carId: 'mercedes-benz-s-580' },
      { name: 'BMW', desc: 'The ultimate driving machine — M division performance with everyday usability.', signature: 'M4 Competition', carId: 'bmw-m4-competition' },
      { name: 'Porsche', desc: 'Seventy-five years of sports car obsession, from the 911 to electric Taycan.', signature: '911 GT3 RS', carId: 'porsche-911-gt3-rs' },
      { name: 'Audi', desc: 'Vorsprung durch Technik — quattro grip and RS performance in every segment.', signature: 'RS 7', carId: 'audi-rs-7' },
      { name: 'Mercedes-AMG', desc: 'Handcrafted engines from Affalterbach — one man, one engine.', signature: 'GT 63', carId: 'mercedes-amg-gt-63' },
      { name: 'Maybach', desc: 'The pinnacle of Mercedes luxury — chauffeur-grade opulence.', signature: 'S 580 4MATIC', carId: 'mercedes-benz-s-580' },
    ],
  },
  {
    group: 'Italian Excellence',
    tagline: 'Passion, drama and design that stops traffic.',
    brands: [
      { name: 'Ferrari', desc: 'Maranello’s prancing horse — Formula 1 heritage in every road car.', signature: '296 GTB', carId: 'ferrari-296-gtb' },
      { name: 'Lamborghini', desc: 'Sant’Agata’s raging bulls — theatre, V12s and scissor doors.', signature: 'Revuelto', carId: 'lamborghini-revuelto' },
      { name: 'Maserati', desc: 'Modena’s trident — Italian grand touring with a Nettuno heart.', signature: 'MC20', carId: 'maserati-mc20' },
      { name: 'Pagani', desc: 'Atelier hypercars from San Cesario — jewellery that happens to drive.', signature: 'Utopia', carId: 'pagani-utopia' },
      { name: 'Alfa Romeo', desc: 'La meccanica delle emozioni — Italian soul since 1910.', signature: 'MC20', carId: 'maserati-mc20' },
    ],
  },
  {
    group: 'British Luxury',
    tagline: 'Handcrafted heritage, from Crewe to Woking.',
    brands: [
      { name: 'Rolls-Royce', desc: 'Goodwood’s magic carpet — the quietest, most effortless cars on earth.', signature: 'Spectre', carId: 'rolls-royce-spectre' },
      { name: 'Bentley', desc: 'Crewe craftsmanship — grand tourers built by hand, driven at 300 km/h.', signature: 'Continental GT Speed', carId: 'bentley-continental-gt-speed' },
      { name: 'Aston Martin', desc: 'Gaydon’s super tourers — Bond’s choice, and the connoisseur’s.', signature: 'DB12', carId: 'aston-martin-db12' },
      { name: 'McLaren', desc: 'Formula 1 technology in carbon-fibre road cars from Woking.', signature: '750S', carId: 'mclaren-750s' },
      { name: 'Jaguar', desc: 'Coventry’s leaping cat — a century of sporting elegance.', signature: 'DB12', carId: 'aston-martin-db12' },
      { name: 'Land Rover', desc: 'Solihull’s original luxury SUV — go anywhere, in first class.', signature: 'Range Rover Autobiography', carId: 'range-rover-autobiography' },
    ],
  },
  {
    group: 'Swedish Innovation',
    tagline: 'Minimalist design, safety leadership, electric ambition.',
    brands: [
      { name: 'Volvo', desc: 'Gothenburg’s human-centric luxury — safety as a design philosophy.', signature: 'S90 Recharge', carId: 'volvo-s90-recharge' },
      { name: 'Polestar', desc: 'Pure electric performance with Scandinavian minimalism.', signature: 'S90 Recharge', carId: 'volvo-s90-recharge' },
      { name: 'Koenigsegg', desc: 'Ängelholm’s record-breakers — 1,600 hp, built by hand in Sweden.', signature: 'Jesko', carId: 'koenigsegg-jesko' },
    ],
  },
  {
    group: 'Japanese Performance',
    tagline: 'Engineering precision with relentless reliability.',
    brands: [
      { name: 'Lexus', desc: 'Toyota’s luxury arm — Takumi craftsmanship and hybrid mastery.', signature: 'S90 Recharge', carId: 'volvo-s90-recharge' },
      { name: 'Nissan', desc: 'From the GT-R to the Z — Japan’s performance heritage.', signature: 'M4 Competition', carId: 'bmw-m4-competition' },
      { name: 'Toyota', desc: 'The world’s largest carmaker — GR performance and hybrid leadership.', signature: 'M4 Competition', carId: 'bmw-m4-competition' },
      { name: 'Honda', desc: 'Type R precision and engineering excellence since 1948.', signature: 'M4 Competition', carId: 'bmw-m4-competition' },
      { name: 'Acura', desc: 'Honda’s performance-luxury division — precision-crafted performance.', signature: 'M4 Competition', carId: 'bmw-m4-competition' },
    ],
  },
  {
    group: 'Other Icons',
    tagline: 'The outliers that rewrote the rules.',
    brands: [
      { name: 'Bugatti', desc: 'Molsheim’s W16 legends — the pursuit of absolute speed.', signature: 'Chiron Super Sport', carId: 'bugatti-chiron-super-sport' },
      { name: 'Rimac', desc: 'Croatia’s electric hypercar pioneer — 1,914 hp, zero petrol.', signature: 'Nevera', carId: 'rimac-nevera' },
      { name: 'Cadillac', desc: 'America’s standard of the world — bold, electric, unapologetic.', signature: 'Range Rover Autobiography', carId: 'range-rover-autobiography' },
      { name: 'Lucid', desc: 'Silicon Valley’s electric super-sedan — 1,234 hp of Californian ambition.', signature: 'Air Sapphire', carId: 'lucid-air-sapphire' },
      { name: 'Lotus', desc: 'Hethel’s handling masters — simplify, then add lightness.', signature: 'Emira', carId: 'lotus-emira' },
    ],
  },
]

export const monogram = (name) =>
  name.split(/[\s-]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
