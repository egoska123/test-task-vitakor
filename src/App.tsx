import  { useState, useMemo } from 'react';
import { parseHarryPotterDate, isDateInRange } from './utils';
import styles from './App.module.css';
import { useCharacters } from './hooks';
import { DateFilter, FacultyChart } from './components';

function App() {
  const { characters, isLoading, error } = useCharacters();
  const [dateRange, setDateRange] = useState<{ start: Date | null; end: Date | null }>({
    start: null,
    end: null
  });

  const filteredCharacters = useMemo(() => {
    // Сначала фильтруем только студентов Хогвартса
    const hogwartsStudents = characters.filter(character => 
      character.hogwartsStudent === true
    );

    console.log('Всего персонажей:', characters.length);
    console.log('Студентов Хогвартса:', hogwartsStudents.length);

    // Фильтр работает только когда введены ОБЕ даты
    if (!dateRange.start || !dateRange.end) {
      console.log('Даты не выбраны полностью, показываем всех студентов Хогвартса');
      return hogwartsStudents;
    }

    // Если выбраны обе даты, фильтруем студентов по дате рождения
    const filteredByDate = hogwartsStudents.filter(character => {
      const dobDate = parseHarryPotterDate(character.dateOfBirth);
      const isInRange = isDateInRange(dobDate, dateRange.start, dateRange.end);
      
      if (!isInRange) {
        console.log('Студент исключен по дате:', character.name, 'Дата рождения:', character.dateOfBirth);
      }
      
      return isInRange;
    });

    console.log('Фильтрация по датам:', {
      startDate: dateRange.start,
      endDate: dateRange.end,
      totalHogwartsStudents: hogwartsStudents.length,
      filteredStudents: filteredByDate.length,
      sampleFiltered: filteredByDate.slice(0, 3)
    });

    return filteredByDate;
  }, [characters, dateRange]);

  const handleFilter = (startDate: Date | null, endDate: Date | null) => {
    console.log('Применяем фильтр по датам:', { startDate, endDate });
    setDateRange({ start: startDate, end: endDate });
  };

  if (error) {
    return (
      <div className={styles.app}>
        <div className={styles.error}>
          Ошибка загрузки данных: {error}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Статистика студентов Хогвартса</h1>
        <p className={styles.subtitle}>
          {dateRange.start && dateRange.end 
            ? `Студенты, родившиеся с ${dateRange.start.toLocaleDateString('ru-RU')} по ${dateRange.end.toLocaleDateString('ru-RU')}`
            : 'Все студенты Хогвартса'
          }
        </p>
      </header>

      <main className={styles.main}>
        <section className={styles.filtersSection}>
          <DateFilter
            onFilter={handleFilter} 
            isLoading={isLoading} 
          />
        </section>
        
        <section className={styles.chartSection}>
          {isLoading ? (
            <div className={styles.loading}>
              <div className={styles.loadingSpinner}>⚡</div>
              <p>Загрузка данных из Хогвартса...</p>
            </div>
          ) : (
            <FacultyChart data={filteredCharacters} />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;