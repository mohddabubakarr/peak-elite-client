export const checklistGroups = [
  {
    id: 'wardrobe',
    items: [
      { id: 'colour', price: 15, unit: 'wardrobe' },
      { id: 'folding', price: 15, unit: 'wardrobe' },
      { id: 'wardSmall', price: 15, unit: 'wardrobe' },
      { id: 'wardMedium', price: 20, unit: 'wardrobe' },
      { id: 'wardLarge', price: 35, unit: 'wardrobe' },
      { id: 'seasonal', price: 15, starting: true },
    ],
  },
  {
    id: 'home',
    items: [
      { id: 'declutter', price: 20, unit: 'area' },
      { id: 'kitchenCab', price: 20, unit: 'cabinet' },
      { id: 'pantry', price: 15, unit: 'pantry' },
      { id: 'fridge', price: 15, unit: 'fridge' },
      { id: 'laundry', price: 15, unit: 'area' },
      { id: 'unboxing', price: 5, unit: 'area', starting: true },
      { id: 'toys', price: 15, starting: true },
    ],
  },
  {
    id: 'cleaning',
    items: [
      { id: 'deep', price: 35, starting: true },
      { id: 'general', price: 3, hourly: true, minHours: 3 },
    ],
  },
];
