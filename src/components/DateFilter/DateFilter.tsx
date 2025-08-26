import React from 'react';
import styles from './DateFilter.module.css';
import { Calendar } from '../Calendar';
import { DateInput } from './DateInput';
import { Button } from './Button';
import { useDateFilter } from '../../hooks';
import { getButtonText } from '../../utils';

interface DateFilterProps {
  onFilter: (startDate: Date | null, endDate: Date | null) => void;
  isLoading?: boolean;
}

export const DateFilter: React.FC<DateFilterProps> = ({ onFilter, isLoading = false }) => {
  const {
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
  } = useDateFilter(onFilter);
  
  const buttonText = getButtonText(isLoading);
  const canSubmitWithLoading = canSubmit && !isLoading;

  return (
    <div className={styles.dateFilter}>
      <form onSubmit={handleSubmit} className={styles.filterForm}>
        <div className={styles.dateInputs}>
          <DateInput
            label="С:"
            date={startDate}
            onClick={() => setShowStartCalendar(true)}
          />
          <DateInput
            label="По:"
            date={endDate}
            onClick={() => setShowEndCalendar(true)}
          />
        </div>
        <div className={styles.buttonGroup}>
          <Button 
            type="submit" 
            disabled={!canSubmitWithLoading} 
            variant="primary"
          >
            {buttonText}
          </Button>
          <Button 
            type="button" 
            onClick={handleReset}
            variant="secondary"
            disabled={isLoading}
          >
            Сбросить
          </Button>
        </div>
      </form>

      {/* Календари */}
      {showStartCalendar && (
        <Calendar
          selectedDate={startDate ? new Date(startDate) : null}
          onDateSelect={handleStartDateSelect}
          onClose={() => setShowStartCalendar(false)}
          maxDate={endDate ? new Date(endDate) : undefined}
        />
      )}

      {showEndCalendar && (
        <Calendar
          selectedDate={endDate ? new Date(endDate) : null}
          onDateSelect={handleEndDateSelect}
          onClose={() => setShowEndCalendar(false)}
          minDate={startDate ? new Date(startDate) : undefined}
        />
      )}
    </div>
  );
};