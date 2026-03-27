const BASE_APPLIANCES = [
  'AC',
  'Lights',
  'Fan',
  'Washing Machine',
  'Microwave',
  'Oven',
  'Dishwasher',
  'Dryer',
  'Motor',
  'Electric Stove',
  'Refrigerator',
  'TV',
  'Water Heater',
  'Air Purifier',
  'Humidifier',
  'Dehumidifier'
];

const TOTAL_HOUSES = 20;
const MIN_APPLIANCES_PER_HOUSE = 8;
const MAX_APPLIANCES_PER_HOUSE = 16;

const createSeededRandom = (seed) => {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
};

const shuffleWithSeed = (items, seed) => {
  const random = createSeededRandom(seed);
  const arr = [...items];

  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
};

export const HOUSE_APPLIANCE_MAP = Array.from({ length: TOTAL_HOUSES }, (_, index) => {
  const houseId = index + 1;
  const randomized = shuffleWithSeed(BASE_APPLIANCES, houseId * 9973);
  const countRange = MAX_APPLIANCES_PER_HOUSE - MIN_APPLIANCES_PER_HOUSE + 1;
  const applianceCount = MIN_APPLIANCES_PER_HOUSE + (houseId % countRange);
  return [houseId, randomized.slice(0, applianceCount)];
}).reduce((acc, [houseId, appliances]) => {
  acc[houseId] = appliances;
  return acc;
}, {});

export const getHouseAppliances = (houseId) => {
  const normalizedHouse = Number(houseId);
  return HOUSE_APPLIANCE_MAP[normalizedHouse] || HOUSE_APPLIANCE_MAP[1];
};

export const getAllAppliances = () => BASE_APPLIANCES;
