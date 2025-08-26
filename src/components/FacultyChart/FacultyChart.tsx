import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { HOUSE_NAMES, HOUSES, BAR_COLORS } from '../../constants';
import { aggregateDataByHouse, hasChartData } from '../../utils/chartUtils';
import styles from './FacultyChart.module.css';
import type { Character } from '../../types';
import { NoData } from '../NoData/NoData';
import { SvgGradients } from '../../assets/svg/SvgGradients';
import { CustomTooltip } from '../CustomTooltip/CustomTooltip';

interface FacultyChartProps {
  data: Character[];
}

const renderCustomBar = (props: any) => {
  const { fill, x, y, height, payload } = props;
  
  const houseColor = BAR_COLORS[payload.house as keyof typeof BAR_COLORS] || fill;
  
  return (
    <rect
      x={x}
      y={y}
      width={28}
      height={height}
      fill={houseColor}
      rx={8}
    />
  );
};

export const FacultyChart: React.FC<FacultyChartProps> = ({ data }) => {
  console.log('FacultyChart получил данные:', {
    dataLength: data.length,
    sampleData: data.slice(0, 3),
    allHouses: data.map(c => c.house).filter(Boolean)
  });

  // Анализируем данные - только студенты Хогвартса с факультетами
  const studentsWithHouses = data.filter(c => c.hogwartsStudent && c.house && HOUSES.includes(c.house));

  console.log('Анализ данных:', {
    total: data.length,
    studentsWithHouses: studentsWithHouses.length,
    sampleWithHouse: studentsWithHouses.slice(0, 3),
    // Добавляем детальную диагностику
    hogwartsStudents: data.filter(c => c.hogwartsStudent).length,
    studentsWithHouse: data.filter(c => c.house).length,
    studentsWithValidHouse: data.filter(c => c.house && HOUSES.includes(c.house)).length,
    allHousesInData: [...new Set(data.map(c => c.house).filter(Boolean))],
    HOUSES: HOUSES
  });

  // Передаем уже отфильтрованных студентов в aggregateDataByHouse
  const chartData = aggregateDataByHouse(studentsWithHouses);
  
  console.log('Данные для графика:', chartData);

  // Проверяем, есть ли данные для отображения
  if (!hasChartData(chartData)) {
    console.log('Нет данных для графика, показываем NoData');
    return <NoData />;
  }

  console.log('Показываем график с данными:', chartData.length, 'факультетов');

  // Вычисляем статистику - используем только студентов с факультетами
  const totalStudentsWithHouses = chartData.reduce((sum, item) => sum + item.count, 0);
  const totalStudents = totalStudentsWithHouses; // Теперь это точно соответствует chartData!

  return (
    <div className={styles.facultyChart}>
      <div className={styles.chartHeader}>
        <h2 className={styles.chartTitle}>Распределение студентов по факультетам</h2>
        <p className={styles.chartSubtitle}>
          Всего студентов Хогвартса: {totalStudents}
        </p>
      </div>
      
      <div className={styles.chartWrapper}>
        <SvgGradients />

        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            
            <XAxis 
              dataKey="house" 
              axisLine={false}
              tickLine={false}
              tick={{ 
                fill: 'var(--color-text-primary)', 
                fontFamily: 'var(--font-family-primary)',
                fontSize: 12
              }}
              tickFormatter={(value) => HOUSE_NAMES[value as keyof typeof HOUSE_NAMES] || value}
            />
            
            <YAxis 
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ 
                fill: 'var(--color-text-primary)',
                fontFamily: 'var(--font-family-primary)',
                fontSize: 12
              }}
              width={40}
            />
            <Tooltip 
              content={<CustomTooltip />}
              cursor={false}
            />
            
            <Bar 
              dataKey="count" 
              name="Количество студентов"
              fill="#8884d8"
              shape={renderCustomBar}
              minPointSize={5}
              barSize={28}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.legend}>
        {chartData.map((item) => {
          const houseColor = BAR_COLORS[item.house as keyof typeof BAR_COLORS] || item.color;
          
          return (
            <div key={item.house} className={styles.legendItem}>
              <div 
                className={styles.legendColor} 
                style={{ backgroundColor: houseColor }}
              ></div>
              <span className={styles.legendLabel}>
                {HOUSE_NAMES[item.house as keyof typeof HOUSE_NAMES] || item.house}
              </span>
              <span className={styles.legendValue}>{item.count}</span>
              <span className={styles.legendPercentage}>
                {((item.count / totalStudents) * 100).toFixed(1)}%
              </span>
            </div>
          );
        })}
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Всего студентов</div>
          <div className={styles.statNumber}>{totalStudents}</div>
          <div className={`${styles.statChange} positive`}>Хогвартс</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Факультетов</div>
          <div className={styles.statNumber}>{chartData.length}</div>
          <div className={`${styles.statChange} positive`}>4</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Самый большой</div>
          <div className={styles.statNumber}>
            {chartData.reduce((max, item) => item.count > max.count ? item : max).house}
          </div>
          <div className={`${styles.statChange} positive`}>
            {chartData.reduce((max, item) => item.count > max.count ? item : max).count}
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Среднее по факультету</div>
          <div className={styles.statNumber}>
            {Math.round(totalStudentsWithHouses / chartData.length)}
          </div>
          <div className={`${styles.statChange} positive`}>студентов</div>
        </div>
      </div>
    </div>
  );
};