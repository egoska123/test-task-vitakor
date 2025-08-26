export const getDaysInMonth = (date: Date, minDate?: Date, maxDate?: Date) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const firstDayOfWeek = firstDay.getDay();
  
  // Корректируем для понедельника как первый день недели
  const adjustedFirstDay = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;
  
  const days = [];
  
  // Добавляем дни предыдущего месяца
  const prevMonth = new Date(year, month - 1, 0);
  for (let i = adjustedFirstDay - 1; i >= 0; i--) {
    days.push({
      date: new Date(year, month - 1, prevMonth.getDate() - i),
      isCurrentMonth: false,
      isDisabled: false
    });
  }
  
  // Добавляем дни текущего месяца
  for (let i = 1; i <= daysInMonth; i++) {
    const date = new Date(year, month, i);
    const isDisabled = Boolean((minDate && date < minDate) || (maxDate && date > maxDate));
    days.push({
      date,
      isCurrentMonth: true,
      isDisabled
    });
  }
  
  // Добавляем дни следующего месяца
  const remainingDays = 42 - days.length; // 6 недель * 7 дней
  for (let i = 1; i <= remainingDays; i++) {
    days.push({
      date: new Date(year, month + 1, i),
      isCurrentMonth: false,
      isDisabled: false
    });
  }
  
  return days;
};

export const isToday = (date: Date) => {
  const today = new Date();
  return date.getDate() === today.getDate() &&
         date.getMonth() === today.getMonth() &&
         date.getFullYear() === today.getFullYear();
};

export const isSelected = (date: Date, selectedDate: Date | null) => {
  if (!selectedDate) return false;
  return date.getDate() === selectedDate.getDate() &&
         date.getMonth() === selectedDate.getMonth() &&
         date.getFullYear() === selectedDate.getFullYear();
};

export const monthNames = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];

export const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export const generateYears = (startYear: number = 1000, endYear: number = 2025) => {
  return Array.from({ length: endYear - startYear + 1 }, (_, i) => endYear - i);
};
