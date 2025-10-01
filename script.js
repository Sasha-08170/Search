document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.querySelector('.search__input');
  const clearButton = document.querySelector('.search__clear');
  const cardText = document.querySelector('.card__text');
  const originalText = cardText.textContent;

  function highlightText(searchText) {
    if (!searchText.trim()) {
      cardText.innerHTML = originalText;
      return;
    }

    const regex = new RegExp(searchText, 'gi');
    const newText = originalText.replace(regex, match => `<span class="highlight">${match}</span>`);
    cardText.innerHTML = newText;
  }

  searchInput.addEventListener('input', (e) => {
    highlightText(e.target.value);
  });

  clearButton.addEventListener('click', () => {
    searchInput.value = '';
    cardText.innerHTML = originalText;
    searchInput.focus();
  });
});
  // Слушаем событие ввода в поле поиска
  searchInput.addEventListener('input', (e) => {
    highlightText(e.target.value);
  });

  // Обработчик клика по кнопке очистки
  clearButton.addEventListener('click', () => {
    searchInput.value = ''; // Очищаем поле ввода
    cardText.innerHTML = originalText; // Восстанавливаем исходный текст
    searchInput.focus(); // Возвращаем фокус на поле ввода
  });
