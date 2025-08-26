
import { HOUSES, HOUSE_COLORS } from '../constants/houses';
import type { Character } from '../types/Character';
import type { FacultyChartData } from '../types/Chart';

export const aggregateDataByHouse = (characters: Character[]): FacultyChartData[] => {
  const countMap: Record<string, number> = {};

  HOUSES.forEach(house => {
    countMap[house] = 0;
  });

  // Теперь characters уже отфильтрованы как студенты Хогвартса с факультетами
  characters.forEach(character => {
    if (character.house && HOUSES.includes(character.house)) {
      countMap[character.house]++;
    }
  });

  return HOUSES.map(house => ({
    house,
    count: countMap[house],
    color: HOUSE_COLORS[house],
  }));
};

export const hasChartData = (data: FacultyChartData[]): boolean => {
  return data.some(item => item.count > 0);
};