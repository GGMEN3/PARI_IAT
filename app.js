// Регистрация Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js');
}

// Пример структуры data.json, который обновляет твой скрипт:
// { "totalPairs": 40, "completedPairs": 18, "hoursPerPair": 2 }
const DATA_URL = './data.json';

async function updateDashboard() {
  const statusEl = document.getElementById('status');
  try {
    // Параметр ?t=... отключает кэширование старых цифр в Safari
    const response = await fetch(`${DATA_URL}?t=${Date.now()}`);
    const data = await response.json();

    const passedPairs = data.completedPairs;
    const leftPairs = Math.max(0, data.totalPairs - passedPairs);
    const hoursPerPair = data.hoursPerPair || 2;

    document.getElementById('passed-pairs').textContent = `${passedPairs} пар`;
    document.getElementById('passed-hours').textContent = `${passedPairs * hoursPerPair} ч`;
    document.getElementById('left-pairs').textContent = `${leftPairs} пар`;
    document.getElementById('left-hours').textContent = `${leftPairs * hoursPerPair} ч`;

    const time = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    statusEl.textContent = `Обновлено в ${time}`;
  } catch (err) {
    statusEl.textContent = 'Ошибка загрузки данных';
  }
}

// Обновляем при открытии, каждые 30 секунд и при возврате в приложение на iPhone
updateDashboard();
setInterval(updateDashboard, 30000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') updateDashboard();
});
