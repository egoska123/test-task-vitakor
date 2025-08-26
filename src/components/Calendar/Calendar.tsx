import React from 'react';
import styles from './Calendar.module.css';
import { useCalendarState } from '../../hooks';
import { 
  getDaysInMonth, 
  isToday, 
  isSelected, 
  monthNames,
  generateYears 
} from '../../utils';
import { PickerHeader } from './PickerHeader';
import { DayButton } from './DayButton';
import { PickerItem } from './PickerItem';
import { FooterButton } from './FooterButton';
import { WeekDays } from './WeekDays';
import { CalendarHeader } from './CalendarHeader';

interface CalendarProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
  onClose: () => void;
  minDate?: Date;
  maxDate?: Date;
}

export const Calendar: React.FC<CalendarProps> = ({
  selectedDate,
  onDateSelect,
  onClose,
  minDate,
  maxDate
}) => {
  const {
    currentDate,
    showYearPicker,
    showMonthPicker,
    closePickers,
    toggleMonthPicker,
    toggleYearPicker,
    updateCurrentDate
  } = useCalendarState();
  
  const goToPreviousMonth = () => {
    updateCurrentDate(currentDate.getFullYear(), currentDate.getMonth() - 1);
  };
  
  const goToNextMonth = () => {
    updateCurrentDate(currentDate.getFullYear(), currentDate.getMonth() + 1);
  };
  
  const goToToday = () => {
    const today = new Date();
    updateCurrentDate(today.getFullYear(), today.getMonth());
    onDateSelect(today);
  };
  
  const handleDateClick = (day: { date: Date; isCurrentMonth: boolean; isDisabled: boolean }) => {
    if (day.isDisabled) return;
    onDateSelect(day.date);
    closePickers();
  };
  
  const handleYearSelect = (year: number) => {
    updateCurrentDate(year, currentDate.getMonth());
  };
  
  const handleMonthSelect = (month: number) => {
    updateCurrentDate(currentDate.getFullYear(), month);
  };
  
  const days = getDaysInMonth(currentDate, minDate, maxDate);
  const years = generateYears();
  
  return (
    <div className={styles.calendarOverlay} onClick={() => {
      onClose();
      closePickers();
    }}>
      <div className={styles.calendar} onClick={(e) => e.stopPropagation()}>
        <CalendarHeader
          currentDate={currentDate}
          showMonthPicker={showMonthPicker}
          showYearPicker={showYearPicker}
          onPreviousMonth={goToPreviousMonth}
          onNextMonth={goToNextMonth}
          onToggleMonthPicker={toggleMonthPicker}
          onToggleYearPicker={toggleYearPicker}
        />
        
        {/* Выбор месяца */}
        {showMonthPicker && (
          <div className={styles.monthPicker} style={{display: 'block', visibility: 'visible', opacity: 1}}>
            <PickerHeader 
              title="Выберите месяц" 
              onClose={() => closePickers()} 
            />
            <div className={styles.pickerGrid}>
              {monthNames.map((month, index) => (
                <PickerItem
                  key={index}
                  value={month}
                  isActive={index === currentDate.getMonth()}
                  onClick={() => handleMonthSelect(index)}
                />
              ))}
            </div>
          </div>
        )}
        
        {/* Выбор года */}
        {showYearPicker && (
          <div className={styles.yearPicker} style={{display: 'block', visibility: 'visible', opacity: 1}}>
            <PickerHeader 
              title="Выберите год" 
              onClose={() => closePickers()} 
            />
            <div className={styles.pickerGrid}>
              {years.map((year) => (
                <PickerItem
                  key={year}
                  value={year}
                  isActive={year === currentDate.getFullYear()}
                  onClick={() => handleYearSelect(year)}
                />
              ))}
            </div>
          </div>
        )}
        

        
        <WeekDays />
        
        <div className={styles.daysGrid}>
          {days.map((day, index) => (
            <DayButton
              key={index}
              day={day}
              isToday={isToday(day.date)}
              isSelected={isSelected(day.date, selectedDate)}
              onClick={() => handleDateClick(day)}
            />
          ))}
        </div>
        
        <div className={styles.calendarFooter}>
          <FooterButton 
            onClick={() => {
              onClose();
              closePickers();
            }}
          >
            Закрыть
          </FooterButton>
          <FooterButton 
            onClick={goToToday}
          >
            Сегодня
          </FooterButton>
        </div>
      </div>
    </div>
  );
};
