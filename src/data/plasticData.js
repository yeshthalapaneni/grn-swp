export const plasticProduction = [
  { year: 1950, tonnes: 2 },
  { year: 1960, tonnes: 8 },
  { year: 1970, tonnes: 30 },
  { year: 1980, tonnes: 70 },
  { year: 1990, tonnes: 120 },
  { year: 2000, tonnes: 210 },
  { year: 2010, tonnes: 280 },
  { year: 2015, tonnes: 320 },
  { year: 2020, tonnes: 380 },
  { year: 2023, tonnes: 400 },
  { year: 2030, tonnes: 580, projected: true },
  { year: 2040, tonnes: 780, projected: true },
  { year: 2050, tonnes: 1100, projected: true },
];

export const oceanAccumulation = [
  { year: 2005, million_tonnes: 5 },
  { year: 2008, million_tonnes: 20 },
  { year: 2010, million_tonnes: 38 },
  { year: 2012, million_tonnes: 60 },
  { year: 2015, million_tonnes: 100 },
  { year: 2017, million_tonnes: 135 },
  { year: 2019, million_tonnes: 165 },
  { year: 2021, million_tonnes: 190 },
  { year: 2023, million_tonnes: 220 },
];

export const plasticTypes = [
  { code: 1, name: 'PET', uses: 'Water bottles, food packaging', recyclable: true, color: '#4A7C2F' },
  { code: 2, name: 'HDPE', uses: 'Milk jugs, detergent bottles', recyclable: true, color: '#4A7C2F' },
  { code: 3, name: 'PVC', uses: 'Pipes, medical equipment', recyclable: false, color: '#8B6914' },
  { code: 4, name: 'LDPE', uses: 'Plastic bags, squeezable bottles', recyclable: false, color: '#8B6914' },
  { code: 5, name: 'PP', uses: 'Yogurt containers, straws', recyclable: false, color: '#8B6914' },
  { code: 6, name: 'PS', uses: 'Styrofoam cups, packing peanuts', recyclable: false, color: '#C0392B' },
  { code: 7, name: 'OTHER', uses: 'Mixed/multi-layer plastics', recyclable: false, color: '#C0392B' },
];

export const recyclingByMaterial = [
  { name: 'Metal', value: 70 },
  { name: 'Paper', value: 58 },
  { name: 'Glass', value: 33 },
  { name: 'E-waste', value: 22 },
  { name: 'Textiles', value: 15 },
  { name: 'Plastic', value: 9 },
];
