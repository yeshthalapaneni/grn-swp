export const ewasteGeneration = [
  { year: 2010, million_tonnes: 33.8 },
  { year: 2012, million_tonnes: 38.2 },
  { year: 2014, million_tonnes: 41.8 },
  { year: 2016, million_tonnes: 44.7 },
  { year: 2018, million_tonnes: 50.0 },
  { year: 2020, million_tonnes: 53.6 },
  { year: 2022, million_tonnes: 59.4 },
  { year: 2023, million_tonnes: 62.0 },
  { year: 2025, million_tonnes: 68.5, projected: true },
  { year: 2027, million_tonnes: 73.8, projected: true },
  { year: 2030, million_tonnes: 82.0, projected: true },
];

export const ewasteByRegion = [
  { region: 'Asia', million_tonnes: 24.9 },
  { region: 'Americas', million_tonnes: 13.1 },
  { region: 'Europe', million_tonnes: 12.0 },
  { region: 'Africa', million_tonnes: 2.9 },
  { region: 'Oceania', million_tonnes: 0.7 },
];

export const carbonComparison = [
  { scenario: 'New Smartphone', kg_co2: 70 },
  { scenario: '3-Year Extension', kg_co2: 14 },
  { scenario: 'New Laptop', kg_co2: 330 },
  { scenario: 'Laptop +3 Years', kg_co2: 40 },
  { scenario: 'New TV 55"', kg_co2: 400 },
  { scenario: 'TV +5 Years', kg_co2: 60 },
];

export const phoneElements = [
  { symbol: 'Au', name: 'Gold', category: 'valuable', use: 'Circuit connectors' },
  { symbol: 'Ag', name: 'Silver', category: 'valuable', use: 'Conductors' },
  { symbol: 'Cu', name: 'Copper', category: 'valuable', use: 'Wiring' },
  { symbol: 'Pd', name: 'Palladium', category: 'valuable', use: 'Capacitors' },
  { symbol: 'In', name: 'Indium', category: 'rare', use: 'Touchscreen' },
  { symbol: 'Co', name: 'Cobalt', category: 'conflict', use: 'Battery' },
  { symbol: 'Ta', name: 'Tantalum', category: 'conflict', use: 'Capacitors' },
  { symbol: 'Sn', name: 'Tin', category: 'conflict', use: 'Solder' },
  { symbol: 'Pb', name: 'Lead', category: 'toxic', use: 'Solder (old)' },
  { symbol: 'Hg', name: 'Mercury', category: 'toxic', use: 'Switches' },
  { symbol: 'Cd', name: 'Cadmium', category: 'toxic', use: 'Rechargeable batteries' },
  { symbol: 'Be', name: 'Beryllium', category: 'toxic', use: 'Connectors' },
];
