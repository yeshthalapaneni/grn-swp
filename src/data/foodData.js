export const foodWasteByStage = [
  { stage: 'Production', developed: 8, developing: 20 },
  { stage: 'Post-harvest', developed: 4, developing: 18 },
  { stage: 'Processing', developed: 5, developing: 9 },
  { stage: 'Distribution', developed: 6, developing: 7 },
  { stage: 'Retail', developed: 19, developing: 6 },
  { stage: 'Consumer', developed: 28, developing: 6 },
];

export const foodWasteVsHunger = [
  { year: 2000, wastedBillion: 1.0, hungryMillion: 811 },
  { year: 2005, wastedBillion: 1.1, hungryMillion: 795 },
  { year: 2010, wastedBillion: 1.2, hungryMillion: 780 },
  { year: 2015, wastedBillion: 1.25, hungryMillion: 734 },
  { year: 2018, wastedBillion: 1.28, hungryMillion: 708 },
  { year: 2020, wastedBillion: 1.3, hungryMillion: 768 },
  { year: 2022, wastedBillion: 1.32, hungryMillion: 733 },
  { year: 2023, wastedBillion: 1.3, hungryMillion: 733 },
];

export const ghgComparison = [
  { sector: 'Food Waste', emissions: 3.3, fill: '#8B6914' },
  { sector: 'Aviation', emissions: 2.5, fill: '#4A7C2F' },
  { sector: 'Shipping', emissions: 1.0, fill: '#2D5016' },
  { sector: 'All Plastics', emissions: 1.8, fill: '#6B8C3E' },
];

export const supplyChainSteps = [
  { label: 'Farm', waste: '5%', icon: 'Tractor', description: 'Crops lost to pests, weather, poor timing' },
  { label: 'Storage', waste: '10%', icon: 'Warehouse', description: 'Improper storage, temperature failures' },
  { label: 'Processing', waste: '5%', icon: 'Factory', description: 'Trimming, quality sorting, offcuts' },
  { label: 'Transport', waste: '3%', icon: 'Truck', description: 'Damage, spoilage during transit' },
  { label: 'Retail', waste: '19%', icon: 'ShoppingBag', description: 'Cosmetic standards, overstocking, expiry' },
  { label: 'Consumer', waste: '28%', icon: 'Home', description: 'Over-purchasing, confusion over dates, leftovers' },
  { label: 'Landfill', waste: '', icon: 'Trash2', description: 'Methane emissions, resource loss' },
];
