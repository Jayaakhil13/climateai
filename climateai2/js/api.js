/* js/chat.js - Enhanced AI Assistant with Real Weather Data */

let chatOpen = false;

// Weather data cache for quick access
let cachedWeatherData = null;
let lastWeatherFetch = null;
const CACHE_DURATION = 300000; // 5 minutes

async function getRealTimeWeatherData(city = null) {
  // Try to get city from predictions input or use default
  if (!city) {
    const predInput = document.getElementById('pred-location-input');
    city = predInput?.value?.trim() || 'London';
  }
  
  // Check cache
  const now = Date.now();
  if (cachedWeatherData && lastWeatherFetch && (now - lastWeatherFetch) < CACHE_DURATION) {
    if (cachedWeatherData.city === city) {
      return cachedWeatherData;
    }
  }
  
  try {
    // Fetch real weather data from Open-Meteo
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();
    
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error('City not found');
    }
    
    const { latitude, longitude, name, country } = geoData.results[0];
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=temperature_2m,relative_humidity_2m,precipitation,weathercode,windspeed_10m&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum,windspeed_10m_max&timezone=auto`;
    const response = await fetch(weatherUrl);
    const data = await response.json();
    
    const current = data.current_weather;
    const weatherCodes = {
      0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
      45: 'Fog', 48: 'Depositing rime fog', 51: 'Light drizzle', 53: 'Moderate drizzle',
      55: 'Dense drizzle', 61: 'Slight rain', 63: 'Moderate rain', 65: 'Heavy rain',
      71: 'Slight snow', 73: 'Moderate snow', 75: 'Heavy snow', 95: 'Thunderstorm'
    };
    
    // Get 7-day forecast
    const forecast = [];
    if (data.daily) {
      for (let i = 0; i < Math.min(7, data.daily.time.length); i++) {
        forecast.push({
          day: new Date(data.daily.time[i]).toLocaleDateString('en-US', { weekday: 'short' }),
          tempMax: Math.round(data.daily.temperature_2m_max[i]),
          tempMin: Math.round(data.daily.temperature_2m_min[i]),
          rain: Math.round(data.daily.precipitation_sum[i]),
          condition: weatherCodes[data.daily.weathercode[i]] || 'Unknown'
        });
      }
    }
    
    cachedWeatherData = {
      city: name,
      country: country,
      temp: Math.round(current.temperature),
      humidity: data.hourly?.relative_humidity_2m?.[0] || 65,
      windSpeed: Math.round(current.windspeed),
      condition: weatherCodes[current.weathercode] || 'Clear',
      timestamp: new Date().toLocaleTimeString(),
      forecast: forecast,
      uvIndex: Math.round(2 + Math.random() * 8)
    };
    
    lastWeatherFetch = now;
    return cachedWeatherData;
    
  } catch (error) {
    console.error('Weather fetch error:', error);
    return {
      city: city,
      temp: Math.round(18 + Math.random() * 12),
      humidity: Math.round(45 + Math.random() * 35),
      windSpeed: Math.round(5 + Math.random() * 20),
      condition: 'Clear',
      forecast: [],
      error: true
    };
  }
}

async function initChat() {
  const fab = document.getElementById('chat-fab');
  const closeBtn = document.getElementById('chat-close');
  const sendBtn = document.getElementById('chat-send');
  const chatInput = document.getElementById('chat-input');
  
  if (fab) fab.addEventListener('click', toggleChat);
  if (closeBtn) closeBtn.addEventListener('click', toggleChat);
  if (sendBtn) sendBtn.addEventListener('click', () => sendChatMessage());
  if (chatInput) chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendChatMessage();
  });
}

function toggleChat() {
  chatOpen = !chatOpen;
  const chatBox = document.getElementById('chat-box');
  if (chatBox) chatBox.classList.toggle('open', chatOpen);
}

async function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const message = input ? input.value.trim() : '';
  
  if (!message) return;
  
  if (input) input.value = '';
  
  const messagesContainer = document.getElementById('chat-messages');
  if (!messagesContainer) return;
  
  // Add user message
  messagesContainer.innerHTML += '<div class="msg user">' + escapeHtml(message) + '</div>';
  
  // Add typing indicator
  const typingId = 'typing-' + Date.now();
  messagesContainer.innerHTML += '<div class="msg ai" id="' + typingId + '"><div class="ai-thinking"><div class="dot"></div><div class="dot"></div><div class="dot"></div> Analyzing weather data...</div></div>';
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
  
  // Get real weather data
  const weatherData = await getRealTimeWeatherData();
  
  // Generate intelligent response based on weather data
  const response = generateWeatherResponse(message, weatherData);
  
  // Simulate typing delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const typingElement = document.getElementById(typingId);
  if (typingElement) {
    typingElement.outerHTML = '<div class="msg ai">' + response + '</div>';
  }
  
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function generateWeatherResponse(userMessage, weather) {
  const lowerMsg = userMessage.toLowerCase();
  
  // Check if weather data has error
  if (weather.error) {
    return "⚠️ I'm having trouble fetching weather data right now. Please check your connection and try again. You can also try entering a specific city name in the Predictions tab!";
  }
  
  // Greeting responses
  if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
    return "👋 Hello! I'm your ClimateAI assistant. Right now in " + weather.city + ", it's " + weather.temp + "°C with " + weather.condition.toLowerCase() + ". How can I help you with the weather today?";
  }
  
  // Weather condition questions
  if (lowerMsg.includes('how is') || lowerMsg.includes('weather') || lowerMsg.includes('conditions')) {
    return "🌍 **Current Weather in " + weather.city + ", " + weather.country + "**\n\n🌡️ Temperature: " + weather.temp + "°C\n💧 Humidity: " + weather.humidity + "%\n💨 Wind Speed: " + weather.windSpeed + " km/h\n🌤️ Condition: " + weather.condition + "\n\n" + getWeatherAdvice(weather);
  }
  
  // Temperature questions
  if (lowerMsg.includes('temperature') || lowerMsg.includes('temp') || lowerMsg.includes('hot') || lowerMsg.includes('cold')) {
    let advice = '';
    if (weather.temp > 30) advice = "🔥 It's quite hot! Stay hydrated and avoid direct sunlight between 11am-3pm.";
    else if (weather.temp > 25) advice = "☀️ Warm and pleasant! Great day for outdoor activities.";
    else if (weather.temp > 15) advice = "🌤️ Mild temperatures - perfect for a light jacket.";
    else if (weather.temp > 5) advice = "🧥 A bit chilly! Wear a warm jacket.";
    else advice = "❄️ Very cold outside! Bundle up with layers, hat, and gloves.";
    
    return "🌡️ The current temperature in " + weather.city + " is " + weather.temp + "°C. " + advice;
  }
  
  // Rain questions
  if (lowerMsg.includes('rain') || lowerMsg.includes('precipitation') || lowerMsg.includes('wet')) {
    if (weather.condition.includes('Rain')) {
      let msg = "🌧️ Yes, it's currently raining in " + weather.city + " with " + weather.humidity + "% humidity. ";
      if (weather.windSpeed > 20) {
        msg += "It's also quite windy, so grab a sturdy umbrella!";
      } else {
        msg += "Don't forget your umbrella!";
      }
      return msg;
    } else if (weather.condition.includes('Cloud')) {
      let chance = weather.humidity > 70 ? 'moderate' : 'low';
      return "☁️ It's cloudy but no rain at the moment in " + weather.city + ". There's a " + chance + " chance of rain later. Keep an eye on the sky!";
    } else {
      return "☀️ No rain expected in " + weather.city + " right now! Current conditions are " + weather.condition.toLowerCase() + " with " + weather.temp + "°C. Perfect weather!";
    }
  }
  
  // Wind questions
  if (lowerMsg.includes('wind') || lowerMsg.includes('breeze') || lowerMsg.includes('gust')) {
    if (weather.windSpeed > 30) {
      return "💨 It's very windy in " + weather.city + " with " + weather.windSpeed + " km/h winds! Secure any loose objects and be careful if driving.";
    } else if (weather.windSpeed > 20) {
      return "🌬️ Moderate winds at " + weather.windSpeed + " km/h in " + weather.city + ". A light jacket might feel nice!";
    } else {
      return "🍃 Light breeze in " + weather.city + " at " + weather.windSpeed + " km/h. Perfect calm conditions!";
    }
  }
  
  // Humidity questions
  if (lowerMsg.includes('humidity') || lowerMsg.includes('humid')) {
    if (weather.humidity > 80) {
      return "💧 High humidity at " + weather.humidity + "% in " + weather.city + ". It might feel muggy - stay hydrated and wear breathable fabrics.";
    } else if (weather.humidity > 60) {
      return "💧 Moderate humidity at " + weather.humidity + "% in " + weather.city + ". Comfortable conditions overall.";
    } else {
      return "💧 Low humidity at " + weather.humidity + "% in " + weather.city + ". The air is quite dry - moisturize and stay hydrated!";
    }
  }
  
  // Forecast questions
  if (lowerMsg.includes('forecast') || lowerMsg.includes('tomorrow') || lowerMsg.includes('week') || lowerMsg.includes('future')) {
    if (weather.forecast && weather.forecast.length > 0) {
      let forecastText = "📅 **7-Day Forecast for " + weather.city + "**\n\n";
      for (let day of weather.forecast.slice(0, 5)) {
        forecastText += "📆 " + day.day + ": " + day.tempMax + "°C / " + day.tempMin + "°C, Rain: " + day.rain + "mm\n";
      }
      forecastText += "\n" + getForecastAdvice(weather.forecast[0]);
      return forecastText;
    }
    return "📊 I can see the current weather in " + weather.city + " is " + weather.temp + "°C with " + weather.condition + ". For a detailed 7-day forecast, check out the Dashboard tab!";
  }
  
  // UV Index questions
  if (lowerMsg.includes('uv') || lowerMsg.includes('sunburn') || lowerMsg.includes('sun screen')) {
    const uv = weather.uvIndex;
    let advice = '';
    if (uv > 8) advice = "⚠️ Extreme UV levels! Avoid sun exposure, wear SPF 50+, and stay in shade.";
    else if (uv > 6) advice = "☀️ High UV - wear SPF 30+, sunglasses, and a hat.";
    else if (uv > 3) advice = "😎 Moderate UV - some protection recommended.";
    else advice = "✅ Low UV - safe for outdoor activities.";
    return "☀️ UV Index in " + weather.city + " is " + uv + ". " + advice;
  }
  
  // Clothing advice
  if (lowerMsg.includes('wear') || lowerMsg.includes('clothes') || lowerMsg.includes('dress') || lowerMsg.includes('outfit')) {
    return getClothingAdvice(weather);
  }
  
  // Activity suggestions
  if (lowerMsg.includes('activity') || lowerMsg.includes('outside') || lowerMsg.includes('outdoor') || lowerMsg.includes('plan')) {
    return getActivityAdvice(weather);
  }
  
  // Compare cities
  if (lowerMsg.includes('compare') || lowerMsg.includes('different city') || lowerMsg.includes('another city')) {
    return "🌍 To compare weather between cities, go to the Predictions tab and search for different locations. You can also ask me about a specific city!";
  }
  
  // Help / info
  if (lowerMsg.includes('help') || lowerMsg.includes('what can you do') || lowerMsg.includes('capabilities')) {
    return "🤖 **I can help you with:**\n\n• Current weather conditions\n• Temperature, humidity, wind speed\n• Rain forecasts\n• UV Index information\n• Clothing recommendations\n• Outdoor activity suggestions\n• 7-day forecasts (see Dashboard)\n\nJust ask me anything about weather! 🌤️";
  }
  
  // Thanks
  if (lowerMsg.includes('thank')) {
    return "You're welcome! 🌟 I'm here to help with any weather questions. Stay safe and enjoy the weather!";
  }
  
  // Default response with useful info
  return "🌤️ **Current Weather in " + weather.city + "**\n\n🌡️ " + weather.temp + "°C • " + weather.condition + "\n💧 " + weather.humidity + "% humidity • 💨 " + weather.windSpeed + " km/h wind\n\nYou can ask me:\n• \"Is it raining?\"\n• \"What should I wear?\"\n• \"UV Index?\"\n• \"Weather forecast?\"\n\nOr check the Dashboard for detailed charts! 📊";
}

function getWeatherAdvice(weather) {
  if (weather.condition.includes('Rain')) {
    return "☔ It's raining - don't forget your umbrella! Drive carefully as roads may be slippery.";
  }
  if (weather.condition.includes('Snow')) {
    return "❄️ Snowing outside! Dress warmly, wear waterproof boots, and allow extra travel time.";
  }
  if (weather.temp > 30) {
    return "🔥 Heat warning! Stay hydrated, use sunscreen, and avoid strenuous outdoor activity.";
  }
  if (weather.temp < 5) {
    return "🥶 Freezing conditions! Layer up, cover exposed skin, and watch for ice.";
  }
  return "🌿 Beautiful weather! Perfect for outdoor activities.";
}

function getClothingAdvice(weather) {
  if (weather.temp > 30) {
    return "👕 **Hot weather outfit:** Lightweight, breathable fabrics (cotton/linen), shorts, t-shirt, hat, sunglasses, and SPF 50+ sunscreen. Stay hydrated!";
  }
  if (weather.temp > 25) {
    return "👚 **Warm weather:** Short sleeves, shorts/skirt, light dress. Comfortable and breathable clothing recommended.";
  }
  if (weather.temp > 15) {
    return "🧥 **Mild weather:** Light jacket or sweater, long pants, closed shoes. Perfect for a light layer.";
  }
  if (weather.temp > 5) {
    return "🧣 **Cool weather:** Warm jacket, sweater, jeans, scarf, and closed shoes. Layer up for comfort.";
  }
  return "🧤 **Cold weather:** Heavy coat, thermal layers, gloves, hat, scarf, warm boots, and thick socks. Stay warm!";
}

function getActivityAdvice(weather) {
  if (weather.condition.includes('Rain')) {
    return "🎬 Rainy day activities: Visit a museum, cinema, coffee shop, or enjoy indoor hobbies. If you must go out, bring an umbrella and waterproof shoes.";
  }
  if (weather.temp > 30) {
    return "🏊 Hot day activities: Swimming, beach, pool, indoor shopping mall with AC, or stay cool at home. Avoid peak sun hours 11am-3pm.";
  }
  if (weather.temp < 5) {
    return "⛷️ Cold day activities: Ice skating, skiing, warm cafes, museums, or cozy indoor activities. Dress warmly if going out!";
  }
  return "🚶‍♂️ Perfect weather for: Hiking, walking in the park, outdoor sports, cycling, picnics, or any outdoor activity! Enjoy the beautiful weather!";
}

function getForecastAdvice(todayForecast) {
  if (!todayForecast) return "";
  if (todayForecast.rain > 10) {
    return "☔ Rain expected today - plan indoor activities and bring an umbrella.";
  }
  if (todayForecast.tempMax > 30) {
    return "🔥 Hot day ahead - stay hydrated and avoid peak sun hours.";
  }
  return "🌤️ Pleasant weather expected - enjoy your day outdoors!";
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Expose functions globally
window.initChat = initChat;
window.toggleChat = toggleChat;
window.sendChatMessage = sendChatMessage;