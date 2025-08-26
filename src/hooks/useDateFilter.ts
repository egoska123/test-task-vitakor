import { useState } from 'react';

export const useDateFilter = (onFilter: (startDate: Date | null, endDate: Date | null) => void) => {
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [showStartCalendar, setShowStartCalendar] = useState(false);
  const [showEndCalendar, setShowEndCalendar] = useState(false);

  const handleStartDateSelect = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    setStartDate(dateString);
    setShowStartCalendar(false);
  };

  const handleEndDateSelect = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    setEndDate(dateString);
    setShowEndCalendar(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const start = startDate ? new Date(startDate) : null;
    const end = endDate ? new Date(endDate) : null;
    
    if (!start || !end) {
      alert('Пожалуйста, введите обе даты');
      return;
    }
    
    if (start > end) {
      alert('Начальная дата не может быть больше конечной');
      return;
    }

    onFilter(start, end);
  };

  const handleReset = () => {
    setStartDate('');
    setEndDate('');
    onFilter(null, null);
  };

  const canSubmit = startDate && endDate;

  return {
    startDate,
    endDate,
    showStartCalendar,
    showEndCalendar,
    setShowStartCalendar,
    setShowEndCalendar,
    handleStartDateSelect,
    handleEndDateSelect,
    handleSubmit,
    handleReset,
    canSubmit
  };
};
