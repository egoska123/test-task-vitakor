import { useState } from 'react';

export const useCalendarState = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showYearPicker, setShowYearPicker] = useState(false);
  const [showMonthPicker, setShowMonthPicker] = useState(false);

  const closePickers = () => {
    setShowMonthPicker(false);
    setShowYearPicker(false);
  };

  const toggleMonthPicker = () => {
    setShowMonthPicker(prev => !prev);
    setShowYearPicker(false);
  };

  const toggleYearPicker = () => {
    setShowYearPicker(prev => !prev);
    setShowMonthPicker(false);
  };

  const updateCurrentDate = (year?: number, month?: number) => {
    const newDate = new Date(
      year ?? currentDate.getFullYear(),
      month ?? currentDate.getMonth(),
      1
    );
    setCurrentDate(newDate);
    closePickers();
  };

  return {
    currentDate,
    showYearPicker,
    showMonthPicker,
    closePickers,
    toggleMonthPicker,
    toggleYearPicker,
    updateCurrentDate
  };
};
