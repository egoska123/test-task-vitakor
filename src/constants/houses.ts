export const HOUSES = ['Gryffindor', 'Slytherin', 'Hufflepuff', 'Ravenclaw'] as const;

export type House = typeof HOUSES[number];

export const HOUSE_COLORS: Record<House, string> = {
  Gryffindor: '#ae0001',
  Slytherin: '#2a623d',
  Hufflepuff: '#ecb939',
  Ravenclaw: '#222f5b',
};

export const HOUSE_GRADIENTS: Record<House, { start: string; end: string }> = {
  Gryffindor: { start: '#ae0001', end: '#740001' },
  Slytherin: { start: '#2a623d', end: '#1a472a' },
  Hufflepuff: { start: '#ecb939', end: '#f0c75e' },
  Ravenclaw: { start: '#222f5b', end: '#0e1a40' },
};

export const HOUSE_NAMES: Record<House, string> = {
  Gryffindor: 'Гриффиндор',
  Slytherin: 'Слизерин',
  Hufflepuff: 'Пуффендуй',
  Ravenclaw: 'Когтевран',
};