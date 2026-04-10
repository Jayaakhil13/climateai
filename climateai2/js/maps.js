/* js/maps.js - Interactive Weather Map */

let weatherMap = null;
let mapMarkers = [];
let mapInitialized = false;

// City coordinates and data
const citiesData = [
  { name: 'London', country: 'UK', lat: 51.5074, lng: -0.1278, icon: '🇬🇧' },
  { name: 'Tokyo', country: 'Japan', lat: 35.6895, lng: 139.6917, icon: '🇯🇵' },
  { name: 'New York', country: 'USA', lat: 40.7128, lng: -74.0060, icon: '🇺🇸' },
  { name: 'Paris', country: 'France', lat: 48.8566, lng: 2.3522, icon: '🇫🇷' },
  { name: 'Sydney', country: 'Australia', lat: -33.8688, lng: 151.2093, icon: '🇦🇺' },
  { name: 'Mumbai', country: 'India', lat: 19.0760, lng: 72.8777, icon: '🇮🇳' },
  { name: 'Beijing', country: 'China', lat: 39.9042, lng: 116.4074, icon: '🇨🇳' },
  { name: 'Cairo', country: 'Egypt', lat: 30.0444, lng: 31.2357, icon: '🇪🇬' },
  { name: 'Moscow', country: 'Russia', lat: 55.7558, lng: 37.6173, icon: '🇷🇺' },
  { name: 'Berlin', country: 'Germany', lat: 52.5200, lng: 13.4050, icon: '🇩🇪' },
  { name: 'Rome', country: 'Italy', lat: 41.9028, lng: 12.4964, icon: '🇮🇹' },
  { name: 'Toronto', country: 'Canada', lat: 43.6532, lng: -79.3832, icon: '🇨🇦' },
  { name: 'Mexico City', country: 'Mexico', lat: 19.4326, lng: -99.1332, icon: '🇲🇽' },
  { name: 'Seoul', country: 'South Korea', lat: 37.5665, lng: 126.9780, icon: '🇰🇷' },
  { name: 'Singapore', country: 'Singapore', lat: 1.3521, lng: 103.8198, icon: '🇸🇬' },
  { name: 'Dubai', country: 'UAE', lat: 25.2048, lng: 55.2708, icon: '🇦🇪' },
  { name: 'São Paulo', country: 'Brazil', lat: -23.5505, lng: -46.6333, icon: '🇧🇷' },
  { name: 'Cape Town', country: 'South Africa', lat: -33.9249, lng: 18.4241, icon: '🇿🇦' },
  { name: 'Bangkok', country: 'Thailand', lat: 13.7367, lng: 100.5231, icon: '🇹🇭' },
  { name: 'Istanbul', country: 'Turkey', lat: 41.0082, lng: 28.9784, icon: '🇹🇷' },
  { name: 'Los Angeles', country: 'USA', lat: 34.0522, lng: -118.2437, icon: '🇺🇸' },
  { name: 'Chicago', country: 'USA', lat: 41.8781, lng: -87.6298, icon: '🇺🇸' },
  { name: 'Shanghai', country: 'China', lat: 31.2304, lng: 121.4737, icon: '🇨🇳' },
  { name: 'Delhi', country: 'India', lat: 28.6139, lng: 77.2090, icon: '🇮🇳' },
  { name: 'Jakarta', country: 'Indonesia', lat: -6.2088, lng: 106.8456, icon: '🇮🇩' }
];

// Cache for weather data
const weatherCache = new Map();

async function getWeatherForCity(cityName) {
  if (weatherCache.has(cityName)) {
    const cached = weatherCache.get(cityName);
    if (Date.now() - cached.timestamp < 300000) {
      return cached.data;
    }
  }
  
  try {
    const weather = await fetchWeather(cityName);
    const cacheData = { data: weather, timestamp: Date.now() };
    weatherCache.set(cityName, cacheData);
    return weather;
  } catch (error) {
    console.error('Weather fetch failed for', cityName);
    return { temp: '--', humidity: '--', windSpeed: '--', condition: 'Unknown' };
  }
}

async function updatePreview(cityName) {
  const city = citiesData.find(c => c.name === cityName);
  if (!city) return;
  
  const previewIcon = document.getElementById('preview-icon');
  const previewLocation = document.getElementById('preview-location');
  const previewTemp = document.getElementById('preview-temp');
  const previewDetails = document.getElementById('preview-details');
  const previewCondition = document.getElementById('preview-condition');
  
  if (!previewIcon) return;
  
  previewLocation.innerHTML = `${city.icon} ${city.name}, ${city.country}`;
  previewTemp.innerHTML = 'Loading...';
  previewDetails.innerHTML = '<span>💧 --%</span><span>💨 -- km/h</span>';
  previewCondition.innerHTML = 'Fetching weather data...';
  
  const weather = await getWeatherForCity(cityName);
  
  const tempColor = weather.temp > 30 ? '#ff5252' : weather.temp > 20 ? '#ffd740' : weather.temp > 10 ? '#4fc3f7' : '#a5d8ff';
  const weatherIcon = getWeatherIcon(weather.condition);
  
  previewIcon.innerHTML = weatherIcon;
  previewTemp.innerHTML = `${weather.temp}°C`;
  previewTemp.style.color = tempColor;
  previewDetails.innerHTML = `<span>💧 ${weather.humidity}%</span><span>💨 ${weather.windSpeed} km/h</span>`;
  previewCondition.innerHTML = weather.condition;
}

function getWeatherIcon(condition) {
  const lowerCond = condition.toLowerCase();
  if (lowerCond.includes('rain')) return '🌧️';
  if (lowerCond.includes('snow')) return '❄️';
  if (lowerCond.includes('cloud')) return '☁️';
  if (lowerCond.includes('thunder')) return '⛈️';
  if (lowerCond.includes('clear')) return '☀️';
  return '🌤️';
}

function initWeatherMap() {
  const mapContainer = document.getElementById('weather-map');
  if (!mapContainer) {
    console.log('Map container not found');
    return;
  }
  
  if (mapInitialized) return;
  mapInitialized = true;
  
  console.log('Initializing map...');
  
  weatherMap = L.map('weather-map').setView([20, 0], 2);
  
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; CartoDB',
    subdomains: 'abcd',
    maxZoom: 19,
    minZoom: 1
  }).addTo(weatherMap);
  
  // Create custom marker
  const customIcon = L.divIcon({
    html: '<div style="font-size: 24px; filter: drop-shadow(2px 2px 4px rgba(0,0,0,0.3)); cursor: pointer;">📍</div>',
    iconSize: [30, 30],
    className: 'custom-marker'
  });
  
  // Add markers
  citiesData.forEach(city => {
    const marker = L.marker([city.lat, city.lng], { icon: customIcon }).addTo(weatherMap);
    
    marker.on('mouseover', async () => {
      document.body.style.cursor = 'pointer';
      await updatePreview(city.name);
      highlightCityInList(city.name);
    });
    
    marker.on('mouseout', () => {
      document.body.style.cursor = 'default';
    });
    
    marker.on('click', () => {
      weatherMap.setView([city.lat, city.lng], 8, { animate: true });
      updatePreview(city.name);
      if (typeof showToast === 'function') {
        showToast(`📍 ${city.name} - Weather loaded!`);
      }
    });
    
    mapMarkers.push({ marker, city });
  });
  
  // Populate cities list
  const citiesGrid = document.querySelector('.cities-grid');
  if (citiesGrid) {
    citiesGrid.innerHTML = citiesData.map(city => `
      <div class="city-chip" data-city="${city.name}">
        ${city.icon} ${city.name}
      </div>
    `).join('');
    
    document.querySelectorAll('.city-chip').forEach(chip => {
      chip.addEventListener('click', async () => {
        const cityName = chip.dataset.city;
        const city = citiesData.find(c => c.name === cityName);
        if (city && weatherMap) {
          weatherMap.setView([city.lat, city.lng], 8, { animate: true });
          await updatePreview(cityName);
          highlightCityInList(cityName);
        }
      });
    });
  }
  
  // Default preview
  updatePreview('London');
  
  console.log('Map initialized with', citiesData.length, 'cities');
}

function highlightCityInList(cityName) {
  document.querySelectorAll('.city-chip').forEach(chip => {
    chip.classList.remove('active');
    if (chip.dataset.city === cityName) {
      chip.classList.add('active');
    }
  });
}

function initMapsPage() {
  console.log('Maps page opened');
  
  // Wait for Leaflet to be ready
  if (typeof L === 'undefined') {
    console.log('Waiting for Leaflet...');
    setTimeout(initMapsPage, 500);
    return;
  }
  
  if (!weatherMap) {
    initWeatherMap();
  } else {
    setTimeout(() => {
      if (weatherMap) weatherMap.invalidateSize();
    }, 100);
  }
}

// Export
window.initMapsPage = initMapsPage;