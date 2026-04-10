/* js/main.js */
// Main application controller - handles navigation and initialization

// Global state
window.appState = {
  currentEvent: 'sun',
  currentWeatherState: 'sun',
  bgTemp: 24,
  chartsInitialized: false
};

// DOM Elements
const pages = {
  home: document.getElementById('page-home'),
  predict: document.getElementById('page-predict'),
  dashboard: document.getElementById('page-dashboard'),
  about: document.getElementById('page-about')
};

// Navigation handler
function showPage(pageId, el) {
  // Hide all pages
  Object.values(pages).forEach(page => {
    if (page) page.classList.remove('active');
  });
  
  // Show selected page
  if (pages[pageId]) pages[pageId].classList.add('active');
  
  // Update nav active state
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-page') === pageId) {
      link.classList.add('active');
    }
  });
  
  // Initialize dashboard charts if needed
  if (pageId === 'dashboard' && window.initCharts) {
    window.initCharts();
  }
  
  return false;
}

// Setup navigation event listeners
function setupNavigation() {
  // Nav links
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const pageId = link.getAttribute('data-page');
      showPage(pageId, link);
    });
  });
  
  // Hero button
  const heroBtn = document.querySelector('.hero-btn');
  if (heroBtn) {
    heroBtn.addEventListener('click', () => {
      showPage('predict', document.querySelector('.nav-links a[data-page="predict"]'));
    });
  }
}

// Initialize ticker with city data
function initTicker() {
  const cities = ['London', 'Tokyo', 'New York', 'Mumbai', 'Sydney', 'Paris', 'Dubai', 'Toronto'];
  const tickerData = [];
  
  cities.forEach(city => {
    const temp = Math.round(10 + Math.random() * 30);
    const humidity = Math.round(40 + Math.random() * 50);
    tickerData.push(`${city} <span>${temp}°C | ${humidity}% humidity</span>`);
    tickerData.push(`${city} <span>${temp}°C | ${humidity}% humidity</span>`);
  });
  
  const tickerInner = document.getElementById('ticker-inner');
  if (tickerInner) {
    tickerInner.innerHTML = tickerData.map(d => `<div class="ticker-item">${d}</div>`).join('');
  }
}

// Update live readings periodically
function setupLiveReadings() {
  const updateReadings = () => {
    const el = document.getElementById('live-readings');
    if (!el) return;
    
    const temp = Math.round(18 + Math.random() * 18);
    const humidity = Math.round(45 + Math.random() * 40);
    const wind = Math.round(5 + Math.random() * 30);
    const uv = Math.round(1 + Math.random() * 9);
    
    window.appState.bgTemp = temp;
    
    if (window.setBackgroundByTemp) {
      window.setBackgroundByTemp(temp);
    }
    
    el.innerHTML = `🌡️ Temp: <strong style="color:${temp > 30 ? '#f85149' : temp < 10 ? '#4dabf7' : '#58a6ff'}">${temp}°C</strong> &nbsp; 
💧 Humidity: <strong>${humidity}%</strong> &nbsp;
💨 Wind: <strong>${wind} km/h</strong> &nbsp;
☀️ UV: <strong>${uv}</strong>`;
  };
  
  updateReadings();
  setInterval(updateReadings, 5000);
}

// Set default datetime for prediction input
function setDefaultDatetime() {
  const dtInput = document.getElementById('datetime-input');
  if (dtInput) {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    dtInput.value = now.toISOString().slice(0, 16);
  }
}

// Initialize all modules when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  initTicker();
  setupLiveReadings();
  setDefaultDatetime();
  
  if (window.initBackground) window.initBackground();
  if (window.initPredictions) window.initPredictions();
  if (window.initChat) window.initChat();
});