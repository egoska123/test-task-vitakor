export const formatDateForDisplay = (dateString: string) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
};

export const getButtonText = (isLoading: boolean) => {
  return isLoading ? 'Загрузка...' : 'Показать график';
};
