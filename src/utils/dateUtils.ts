import { parse, isWithinInterval, isValid } from 'date-fns';

export const parseHarryPotterDate = (dateString: string | null): Date | null => {
  if (!dateString) return null;
  // Парсим дату в формате "dd-MM-yyyy"
  const parsedDate = parse(dateString, 'dd-MM-yyyy', new Date());
  return isValid(parsedDate) ? parsedDate : null;
};

export const isDateInRange = (dateToCheck: Date | null, startDate: Date | null, endDate: Date | null): boolean => {
  // Если дата рождения неизвестна, исключаем персонажа
  if (!dateToCheck) return false;
  
  // Фильтр работает только когда заданы ОБЕ даты
  if (!startDate || !endDate) return false;
  
  // Проверяем вхождение в интервал
  return isWithinInterval(dateToCheck, { start: startDate, end: endDate });
};