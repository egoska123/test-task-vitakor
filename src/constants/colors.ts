// Цвета для баров графика факультетов
export const BAR_COLORS = {
  'Gryffindor': '#8B5CF6',      // Темно-фиолетовый
  'Slytherin': '#A78BFA',       // Средне-фиолетовый  
  'Hufflepuff': '#C4B5FD',      // Светло-фиолетовый
  'Ravenclaw': '#DDD6FE'        // Очень светлый фиолетовый
} as const;

// Тип для ключей цветов
export type HouseKey = keyof typeof BAR_COLORS;
