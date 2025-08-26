# BAR_COLORS Refactoring

## Overview
Вынесены дублированные цвета баров графика в отдельный файл констант для лучшей организации кода.

## Changes Made

### 1. Created Constants File
**`src/constants/colors.ts`**
```typescript
export const BAR_COLORS = {
  'Gryffindor': '#8B5CF6',      // Темно-фиолетовый
  'Slytherin': '#A78BFA',       // Средне-фиолетовый  
  'Hufflepuff': '#C4B5FD',      // Светло-фиолетовый
  'Ravenclaw': '#DDD6FE'        // Очень светлый фиолетовый
} as const;

export type HouseKey = keyof typeof BAR_COLORS;
```

### 2. Updated Constants Index
**`src/constants/index.ts`**
```typescript
export * from './houses';
export * from './colors';
```

### 3. Refactored FacultyChart.tsx
- **Removed duplicate `barColors`** from `renderCustomBar` function
- **Removed duplicate `barColors`** from legend mapping
- **Updated imports** to use `BAR_COLORS` from constants
- **Added type safety** with `keyof typeof BAR_COLORS`

### 4. Fixed Calendar Years Order
**`src/utils/calendarUtils.ts`**
- **Changed `generateYears` function** to return years in descending order
- **Years now go from 2025 to 1000** (newest to oldest)
- **Better UX** - пользователи видят сначала современные годы

## Benefits

### Code Quality
- **DRY Principle** - убрано дублирование кода
- **Single Source of Truth** - цвета определены в одном месте
- **Easier Maintenance** - изменение цветов в одном файле

### Type Safety
- **TypeScript support** - строгая типизация для ключей факультетов
- **IntelliSense** - автодополнение в IDE
- **Compile-time checks** - проверка корректности использования

### Maintainability
- **Centralized colors** - все цвета в одном месте
- **Easy to modify** - простое изменение цветовой схемы
- **Consistent usage** - единообразное использование во всем приложении

### User Experience
- **Better year selection** - годы идут от новых к старым
- **Intuitive navigation** - современные годы в начале списка
- **Faster selection** - не нужно прокручивать до 2025 года

## Usage Examples

### Before (Duplicate Code)
```typescript
// В renderCustomBar
const barColors = {
  'Gryffindor': '#8B5CF6',
  'Slytherin': '#A78BFA',
  // ... дублирование
};

// В легенде
const barColors = {
  'Gryffindor': '#8B5CF6',
  'Slytherin': '#A78BFA',
  // ... то же самое
};
```

### After (Clean Constants)
```typescript
import { BAR_COLORS } from '../../constants';

// В renderCustomBar
const houseColor = BAR_COLORS[payload.house as keyof typeof BAR_COLORS] || fill;

// В легенде
const houseColor = BAR_COLORS[item.house as keyof typeof BAR_COLORS] || item.color;
```

### Calendar Years Order
```typescript
// Before: [1000, 1001, 1002, ..., 2023, 2024, 2025]
// After:  [2025, 2024, 2023, ..., 1002, 1001, 1000]

export const generateYears = (startYear: number = 1000, endYear: number = 2025) => {
  return Array.from({ length: endYear - startYear + 1 }, (_, i) => endYear - i);
};
```

## File Structure
```
src/
├── constants/
│   ├── colors.ts          ← NEW: цвета баров
│   ├── houses.ts          ← существующий
│   └── index.ts           ← обновлен
├── utils/
│   └── calendarUtils.ts   ← обновлен: порядок годов
└── components/
    └── FacultyChart/
        └── FacultyChart.tsx ← обновлен
```

## Notes
- Все цвета сохранены без изменений
- Функциональность осталась прежней
- Улучшена структура и читаемость кода
- Добавлена типизация TypeScript
- **Годы в календаре теперь идут по убыванию** (2025 → 1000)
