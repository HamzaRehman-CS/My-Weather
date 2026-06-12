/* ==========================================================================
   My Weather Application Logic (Vanilla JS Module)
   ========================================================================== */

/// --- Weather Interpretation & SVG Icon Code System ---
const ICONS = {
  sunny: `<svg viewBox="0 0 24 24" class="weather-svg sunny-icon">
    <defs>
      <linearGradient id="sunnyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fdba74" />
        <stop offset="60%" stop-color="#f97316" />
        <stop offset="100%" stop-color="#ea580c" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="12" r="5.5" fill="url(#sunnyGrad)" />
    <g stroke="url(#sunnyGrad)" stroke-width="2.2" stroke-linecap="round">
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </g>
  </svg>`,
  partlyCloudy: `<svg viewBox="0 0 24 24" class="weather-svg partly-cloudy-icon">
    <defs>
      <linearGradient id="pcCloud" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="100%" stop-color="#94a3b8" />
      </linearGradient>
      <linearGradient id="pcSun" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fde047" />
        <stop offset="100%" stop-color="#f97316" />
      </linearGradient>
    </defs>
    <circle cx="16" cy="8" r="4.5" fill="url(#pcSun)" />
    <path d="M17.5 19A3.5 3.5 0 0 0 21 15.5c0-2.79-2.54-4.5-5-4.5h-1a5.5 5.5 0 0 0-10.74 2.1A4 4 0 0 0 8 21h9.5" fill="url(#pcCloud)" />
  </svg>`,
  cloudy: `<svg viewBox="0 0 24 24" class="weather-svg">
    <defs>
      <linearGradient id="overcastCloud" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#e2e8f0" />
        <stop offset="100%" stop-color="#64748b" />
      </linearGradient>
    </defs>
    <path d="M17.5 19A3.5 3.5 0 0 0 21 15.5c0-2.79-2.54-4.5-5-4.5h-1a5.5 5.5 0 0 0-10.74 2.1A4 4 0 0 0 8 21h9.5" fill="url(#overcastCloud)" />
  </svg>`,
  fog: `<svg viewBox="0 0 24 24" class="weather-svg">
    <defs>
      <linearGradient id="fogCloud" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#e2e8f0" />
        <stop offset="100%" stop-color="#94a3b8" />
      </linearGradient>
    </defs>
    <path d="M17.5 19A3.5 3.5 0 0 0 21 15.5c0-2.79-2.54-4.5-5-4.5h-1a5.5 5.5 0 0 0-10.74 2.1A4 4 0 0 0 8 21h9.5" fill="url(#fogCloud)" />
    <line x1="5" y1="22" x2="19" y2="22" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round" />
    <line x1="8" y1="24" x2="16" y2="24" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round" />
  </svg>`,
  drizzle: `<svg viewBox="0 0 24 24" class="weather-svg">
    <defs>
      <linearGradient id="drizCloud" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#cbd5e1" />
        <stop offset="100%" stop-color="#475569" />
      </linearGradient>
      <linearGradient id="drizDrop" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#60a5fa" />
        <stop offset="100%" stop-color="#2563eb" />
      </linearGradient>
    </defs>
    <path d="M17 18a4 4 0 0 0-4-4H8.5A5.5 5.5 0 0 0 3 19.5c0 2.2 1.5 4 4 4h9a4 4 0 0 0 4-4v-.5" fill="url(#drizCloud)" />
    <g stroke="url(#drizDrop)" stroke-width="2" stroke-linecap="round">
      <line x1="8" y1="14" x2="8" y2="17" />
      <line x1="12" y1="15" x2="12" y2="18" />
      <line x1="16" y1="14" x2="16" y2="17" />
    </g>
  </svg>`,
  rain: `<svg viewBox="0 0 24 24" class="weather-svg">
    <defs>
      <linearGradient id="rainCloud" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#64748b" />
        <stop offset="100%" stop-color="#334155" />
      </linearGradient>
      <linearGradient id="rainDrop" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#38bdf8" />
        <stop offset="100%" stop-color="#025a90" />
      </linearGradient>
    </defs>
    <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25" fill="url(#rainCloud)" />
    <g stroke="url(#rainDrop)" stroke-width="2.2" stroke-linecap="round">
      <line x1="8" y1="19" x2="8" y2="23" />
      <line x1="12" y1="21" x2="12" y2="25" />
      <line x1="16" y1="19" x2="16" y2="23" />
    </g>
  </svg>`,
  snow: `<svg viewBox="0 0 24 24" class="weather-svg">
    <defs>
      <linearGradient id="snowCloud" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#e2e8f0" />
        <stop offset="100%" stop-color="#94a3b8" />
      </linearGradient>
    </defs>
    <path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25" fill="url(#snowCloud)" />
    <circle cx="8" cy="21" r="1.5" fill="#f8fafc" />
    <circle cx="12" cy="21" r="1.5" fill="#f8fafc" />
    <circle cx="16" cy="21" r="1.5" fill="#f8fafc" />
  </svg>`,
  storm: `<svg viewBox="0 0 24 24" class="weather-svg">
    <defs>
      <linearGradient id="tsCloud" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#475569" />
        <stop offset="100%" stop-color="#1e293b" />
      </linearGradient>
      <linearGradient id="boltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fef08a" />
        <stop offset="100%" stop-color="#eab308" />
      </linearGradient>
    </defs>
    <path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 8.58" fill="url(#tsCloud)" />
    <polyline points="13 11 9 17 12 17 11 23 15 17 12 17 13 11" fill="url(#boltGrad)"></polyline>
  </svg>`
};

const WEATHER_CODES = {
  0: { desc: 'clear sky', theme: 'clear', icon: ICONS.sunny },
  1: { desc: 'mainly clear', theme: 'partial', icon: ICONS.partlyCloudy },
  2: { desc: 'partly cloudy', theme: 'partial', icon: ICONS.partlyCloudy },
  3: { desc: 'overcast', theme: 'cloudy', icon: ICONS.cloudy },
  45: { desc: 'foggy', theme: 'cloudy', icon: ICONS.fog },
  48: { desc: 'depositing rime fog', theme: 'cloudy', icon: ICONS.fog },
  51: { desc: 'light drizzle', theme: 'rainy', icon: ICONS.drizzle },
  53: { desc: 'moderate drizzle', theme: 'rainy', icon: ICONS.drizzle },
  55: { desc: 'dense drizzle', theme: 'rainy', icon: ICONS.drizzle },
  56: { desc: 'freezing drizzle', theme: 'rainy', icon: ICONS.drizzle },
  57: { desc: 'dense freezing drizzle', theme: 'rainy', icon: ICONS.drizzle },
  61: { desc: 'slight rain', theme: 'rainy', icon: ICONS.rain },
  63: { desc: 'moderate rain', theme: 'rainy', icon: ICONS.rain },
  65: { desc: 'heavy rain', theme: 'rainy', icon: ICONS.rain },
  66: { desc: 'freezing rain', theme: 'rainy', icon: ICONS.rain },
  67: { desc: 'heavy freezing rain', theme: 'rainy', icon: ICONS.rain },
  71: { desc: 'slight snow fall', theme: 'snowy', icon: ICONS.snow },
  73: { desc: 'moderate snow fall', theme: 'snowy', icon: ICONS.snow },
  75: { desc: 'heavy snow fall', theme: 'snowy', icon: ICONS.snow },
  77: { desc: 'snow grains', theme: 'snowy', icon: ICONS.snow },
  80: { desc: 'slight rain showers', theme: 'rainy', icon: ICONS.rain },
  81: { desc: 'moderate rain showers', theme: 'rainy', icon: ICONS.rain },
  82: { desc: 'violent rain showers', theme: 'rainy', icon: ICONS.rain },
  85: { desc: 'slight snow showers', theme: 'snowy', icon: ICONS.snow },
  86: { desc: 'heavy snow showers', theme: 'snowy', icon: ICONS.snow },
  95: { desc: 'thunderstorm', theme: 'stormy', icon: ICONS.storm },
  96: { desc: 'thunderstorm with slight hail', theme: 'stormy', icon: ICONS.storm },
  99: { desc: 'thunderstorm with heavy hail', theme: 'stormy', icon: ICONS.storm }
};

// Safe lookup helper
function getWeatherMeta(code) {
  return WEATHER_CODES[code] || { desc: 'unknown conditions', theme: 'cloudy', icon: WEATHER_CODES[3].icon };
}

// --- DOM Cache Elements ---
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const suggestionsBox = document.getElementById('search-suggestions');
const btnLocation = document.getElementById('btn-location');
const dashboard = document.getElementById('weather-dashboard');
const loadingSpinner = document.getElementById('loading-spinner');
const errorCard = document.getElementById('error-card');
const errorTitle = document.getElementById('error-title');
const errorMessage = document.getElementById('error-message');
const errorClose = document.getElementById('error-close');

// Card elements
const locName = document.getElementById('location-name');
const currentDate = document.getElementById('current-date');
const currentTemp = document.getElementById('current-temp');
const weatherDesc = document.getElementById('weather-description');
const tempRange = document.getElementById('temp-range');
const primaryWeatherIcon = document.getElementById('primary-weather-icon');

// Stat values
const feelsLike = document.getElementById('feels-like-temp');
const humidity = document.getElementById('humidity-val');
const windSpeed = document.getElementById('wind-speed');
const windDir = document.getElementById('wind-direction');
const pressure = document.getElementById('pressure-val');
const feelsLikeDesc = document.getElementById('feels-like-desc');
const humidityDesc = document.getElementById('humidity-desc');

// Lists
const hourlyTimeline = document.getElementById('hourly-timeline');
const dailyList = document.getElementById('daily-list');

// Animation Viewport
const animViewport = document.getElementById('weather-anim-viewport');

// SUGGESTIONS STATE
let suggestionTimeout = null;

// --- SUGGESTION SYSTEM ---
searchInput.addEventListener('input', () => {
  clearTimeout(suggestionTimeout);
  const query = searchInput.value.trim();
  if (query.length < 3) {
    suggestionsBox.classList.add('hidden');
    return;
  }
  suggestionTimeout = setTimeout(() => fetchSuggestions(query), 300);
});

async function fetchSuggestions(query) {
  try {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`);
    const data = await res.json();
    if (data.results && data.results.length > 0) {
      renderSuggestions(data.results);
    } else {
      suggestionsBox.classList.add('hidden');
    }
  } catch (err) {
    console.error('Error loading search autocomplete:', err);
  }
}

function renderSuggestions(cities) {
  suggestionsBox.innerHTML = '';
  cities.forEach(city => {
    const div = document.createElement('div');
    div.className = 'suggestion-item';
    const stateCountry = [city.admin1, city.country].filter(Boolean).join(', ');
    div.innerHTML = `
      <span class="suggestion-city">${city.name}</span>
      <span class="suggestion-details">${stateCountry} (Lat: ${city.latitude.toFixed(2)}, Lon: ${city.longitude.toFixed(2)})</span>
    `;
    div.addEventListener('click', () => {
      suggestionsBox.classList.add('hidden');
      searchInput.value = `${city.name}, ${city.country}`;
      loadWeatherData(city.latitude, city.longitude, `${city.name}, ${city.country}`);
    });
    suggestionsBox.appendChild(div);
  });
  suggestionsBox.classList.remove('hidden');
}

// Hide autocomplete when clicking outside
document.addEventListener('click', (e) => {
  if (!suggestionsBox.contains(e.target) && e.target !== searchInput) {
    suggestionsBox.classList.add('hidden');
  }
});

// --- SUBMIT SEARCH ---
searchForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  suggestionsBox.classList.add('hidden');
  const query = searchInput.value.trim();
  if (!query) return;

  showLoading(true);
  hideError();

  try {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`);
    const data = await res.json();
    if (data.results && data.results.length > 0) {
      const topMatch = data.results[0];
      loadWeatherData(topMatch.latitude, topMatch.longitude, `${topMatch.name}, ${topMatch.country}`);
    } else {
      console.warn('Location not resolved via Open-Meteo geocoding. Trying direct wttr.in lookup.');
      loadWeatherFromWttrDirectly(query);
    }
  } catch (err) {
    console.warn('Geocoding failed. Trying direct wttr.in lookup:', err);
    loadWeatherFromWttrDirectly(query);
  }
});

// Fallback search directly on wttr.in
async function loadWeatherFromWttrDirectly(query) {
  showLoading(true);
  hideError();
  try {
    const res = await fetch(`https://wttr.in/${encodeURIComponent(query)}?format=j1`);
    if (!res.ok) throw new Error('wttr.in failure');
    const data = await res.json();
    
    let label = query;
    if (data.nearest_area && data.nearest_area[0]) {
      const area = data.nearest_area[0];
      const city = area.areaName[0].value;
      const country = area.country[0].value;
      label = `${city}, ${country}`;
    }
    
    const normalized = normalizeWttrData(data);
    renderWeather(normalized, label);
  } catch (err) {
    showError('Weather Lookup Failed', `Failed to retrieve latest atmospheric forecast for "${query}".`);
    showLoading(false);
  }
}

// --- GEOLOCATION HANDLER ---
btnLocation.addEventListener('click', () => {
  if (!navigator.geolocation) {
    showError('Not Supported', 'Your browser does not support geolocation lookup.');
    return;
  }
  showLoading(true);
  hideError();
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;
      let displayName = 'My Coordinates';
      try {
        // Use OpenStreetMap Nominatim for Reverse Geocoding (free, requires user-agent headers/details)
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`);
        const osmData = await res.json();
        if (osmData && osmData.address) {
          const city = osmData.address.city || osmData.address.town || osmData.address.village || osmData.address.suburb;
          const country = osmData.address.country;
          if (city) {
            displayName = `${city}, ${country}`;
          } else {
            displayName = osmData.display_name.split(',').slice(0, 2).join(', ');
          }
        }
      } catch (err) {
        console.warn('Reverse geocoding failed, falling back to coordinates name:', err);
      }
      loadWeatherData(latitude, longitude, displayName);
    },
    (err) => {
      let desc = 'Failed to acquire location permission. Please verify system permissions.';
      if (err.code === err.PERMISSION_DENIED) {
        desc = 'Location access denied. Please enable location permissions in browser settings.';
      }
      showError('Permission Denied', desc);
      showLoading(false);
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
});

// --- WTTR.IN DUAL-API FALLBACK NORMALIZERS ---

function mapWwoToWmo(wwoCode) {
  const code = parseInt(wwoCode);
  switch (code) {
    case 113: return 0; // Clear
    case 116: return 2; // Partly Cloudy
    case 119: return 3; // Cloudy
    case 122: return 3; // Overcast
    case 143:
    case 248:
    case 260: return 45; // Fog
    case 176:
    case 263:
    case 266:
    case 281:
    case 293:
    case 296: return 51; // Light Drizzle / Rain
    case 299:
    case 302:
    case 305:
    case 308:
    case 311:
    case 314:
    case 353:
    case 356: return 63; // Moderate / Heavy Rain
    case 179:
    case 182:
    case 185:
    case 227:
    case 230:
    case 323:
    case 326:
    case 329:
    case 332:
    case 335:
    case 338:
    case 350:
    case 368:
    case 371: return 71; // Snow
    case 200:
    case 386:
    case 389:
    case 392:
    case 395: return 95; // Thunderstorm
    default: return 3; // Default overcast/cloudy
  }
}

function normalizeWttrData(wttrData) {
  const currentCond = wttrData.current_condition[0];
  
  const dailyTime = [];
  const dailyCode = [];
  const dailyMax = [];
  const dailyMin = [];
  
  wttrData.weather.forEach(day => {
    dailyTime.push(day.date);
    const midDayHour = day.hourly && day.hourly[4] ? day.hourly[4] : day.hourly[day.hourly.length - 1];
    dailyCode.push(mapWwoToWmo(midDayHour.weatherCode));
    dailyMax.push(Number(day.maxtempC));
    dailyMin.push(Number(day.mintempC));
  });

  const hourlyTime = [];
  const hourlyTemp = [];
  const hourlyCode = [];
  
  wttrData.weather.forEach(day => {
    day.hourly.forEach(hourSlot => {
      const hourVal = parseInt(hourSlot.time) / 100;
      const hourStr = String(hourVal).padStart(2, '0') + ':00';
      hourlyTime.push(`${day.date}T${hourStr}`);
      hourlyTemp.push(Number(hourSlot.tempC));
      hourlyCode.push(mapWwoToWmo(hourSlot.weatherCode));
    });
  });

  return {
    current: {
      temperature_2m: Number(currentCond.temp_C),
      apparent_temperature: Number(currentCond.FeelsLikeC),
      relative_humidity_2m: Number(currentCond.humidity),
      wind_speed_10m: Number(currentCond.windspeedKmph),
      surface_pressure: Number(currentCond.pressure),
      weather_code: mapWwoToWmo(currentCond.weatherCode)
    },
    daily: {
      time: dailyTime,
      weather_code: dailyCode,
      temperature_2m_max: dailyMax,
      temperature_2m_min: dailyMin
    },
    hourly: {
      time: hourlyTime,
      temperature_2m: hourlyTemp,
      weather_code: hourlyCode
    }
  };
}

// --- RETRIEVE FORECAST DATA ---
async function loadWeatherData(lat, lon, label) {
  showLoading(true);
  hideError();
  
  // 4 seconds connect timeout controller
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4000);
  
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,surface_pressure&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min&timezone=auto`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) throw new Error('API failure');
    const data = await res.json();
    renderWeather(data, label);
  } catch (err) {
    clearTimeout(timeoutId);
    console.warn('Open-Meteo failed, falling back to wttr.in coordinates request:', err);
    
    try {
      const res = await fetch(`https://wttr.in/${lat},${lon}?format=j1`);
      if (!res.ok) throw new Error('wttr.in failure');
      const data = await res.json();
      const normalized = normalizeWttrData(data);
      renderWeather(normalized, label);
    } catch (wttrErr) {
      console.error('All weather services failed to load forecast data:', wttrErr);
      showError('Connection Timeout', 'Failed to retrieve meteorological data. Please check your internet connection.');
      showLoading(false);
    }
  }
}

// --- RENDERING ROUTINES ---
function renderWeather(data, label) {
  const current = data.current;
  const daily = data.daily;
  const hourly = data.hourly;

  // Set Location & Date
  locName.textContent = label;
  currentDate.textContent = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  // Main Weather values
  const currentCode = current.weather_code;
  const meta = getWeatherMeta(currentCode);
  
  currentTemp.textContent = Math.round(current.temperature_2m);
  weatherDesc.textContent = meta.desc;
  primaryWeatherIcon.innerHTML = meta.icon;
  tempRange.innerHTML = `H: ${Math.round(daily.temperature_2m_max[0])}° &nbsp;&bull;&nbsp; L: ${Math.round(daily.temperature_2m_min[0])}°`;

  // Stats Grid Card values
  feelsLike.textContent = Math.round(current.apparent_temperature);
  humidity.textContent = Math.round(current.relative_humidity_2m);
  windSpeed.textContent = Math.round(current.wind_speed_10m);
  pressure.textContent = Math.round(current.surface_pressure);

  // Stats subtext descriptions
  feelsLikeDesc.textContent = current.apparent_temperature > current.temperature_2m 
    ? 'Feels warmer than the actual temperature.' 
    : 'Feels cooler than the actual temperature.';

  // Dew point approximation: Td = T - ((100 - RH)/5)
  const dewPoint = current.temperature_2m - ((100 - current.relative_humidity_2m) / 5);
  humidityDesc.textContent = `The dew point is ${Math.round(dewPoint)}° right now.`;
  windDir.textContent = `Breezy conditions.`;

  // Render Hourly Panels (24 hours)
  hourlyTimeline.innerHTML = '';
  const currentHourIndex = new Date().getHours();
  // Display 24 elements starting around current hour or index 0
  for (let i = 0; i < 24; i++) {
    const timeStr = new Date(hourly.time[i]).toLocaleTimeString('en-US', {
      hour: 'numeric',
      hour12: true
    });
    const code = hourly.weather_code[i];
    const hourMeta = getWeatherMeta(code);
    const temp = Math.round(hourly.temperature_2m[i]);

    const div = document.createElement('div');
    div.className = 'hour-card';
    div.innerHTML = `
      <span class="hour-time">${timeStr}</span>
      <div class="hour-icon">${hourMeta.icon}</div>
      <span class="hour-temp">${temp}°</span>
    `;
    hourlyTimeline.appendChild(div);
  }

  // Render forecast elements
  dailyList.innerHTML = '';
  for (let i = 0; i < daily.time.length; i++) {
    const dateObj = new Date(daily.time[i] + 'T00:00:00');
    const dayName = i === 0 ? 'Today' : dateObj.toLocaleDateString('en-US', { weekday: 'long' });
    const code = daily.weather_code[i];
    const dayMeta = getWeatherMeta(code);
    const max = Math.round(daily.temperature_2m_max[i]);
    const min = Math.round(daily.temperature_2m_min[i]);

    const row = document.createElement('div');
    row.className = 'daily-row';
    row.innerHTML = `
      <span class="daily-day">${dayName}</span>
      <div class="daily-icon-wrapper">${dayMeta.icon}</div>
      <span class="daily-desc">${dayMeta.desc}</span>
      <div class="daily-temps">
        <span class="daily-max">${max}°</span>
        <span class="daily-min">${min}°</span>
      </div>
    `;
    dailyList.appendChild(row);
  }

  // Activate Atmosphere Dynamic Animations & Theme
  setWeatherAtmosphere(meta.theme);

  // Transition UI displays
  showLoading(false);
  dashboard.classList.remove('hidden');
}

// --- ATMOSPHERIC WEATHER ANIMATION GENERATOR ---
function setWeatherAtmosphere(theme) {
  // Update Body Theme Variable Classes
  document.body.className = `theme-${theme}`;

  // Clear animation container
  animViewport.innerHTML = '';

  if (theme === 'clear') {
    // Generate Glowing, spinning Sun (wrapped in static container to optimize shadow rendering)
    animViewport.innerHTML = `
      <div class="anim-sun-container">
        <svg class="anim-sun" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="18" fill="url(#sunGlow)"></circle>
          <!-- Dynamic Rays -->
          <g stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round">
            <line x1="50" y1="18" x2="50" y2="8" />
            <line x1="50" y1="82" x2="50" y2="92" />
            <line x1="18" y1="50" x2="8" y2="50" />
            <line x1="82" y1="50" x2="92" y2="50" />
            <line x1="27" y1="27" x2="20" y2="20" />
            <line x1="73" y1="73" x2="80" y2="80" />
            <line x1="27" y1="73" x2="20" y2="80" />
            <line x1="73" y1="27" x2="80" y2="20" />
          </g>
          <defs>
            <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fbbf24" />
              <stop offset="70%" stop-color="#d97706" />
              <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    `;
  } else if (theme === 'partial') {
    // Generate spinning Sun (wrapped in static partial container to optimize shadow) + drifting Clouds
    animViewport.innerHTML = `
      <div class="anim-sun-container anim-sun-partial-container">
        <svg class="anim-sun anim-sun-partial" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="18" fill="url(#sunGlow)"></circle>
          <g stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round">
            <line x1="50" y1="18" x2="50" y2="8" />
            <line x1="50" y1="82" x2="50" y2="92" />
            <line x1="18" y1="50" x2="8" y2="50" />
            <line x1="82" y1="50" x2="92" y2="50" />
            <line x1="27" y1="27" x2="20" y2="20" />
            <line x1="73" y1="73" x2="80" y2="80" />
            <line x1="27" y1="73" x2="20" y2="80" />
            <line x1="73" y1="27" x2="80" y2="20" />
          </g>
          <defs>
            <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fbbf24" />
              <stop offset="70%" stop-color="#d97706" />
              <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </div>
      <div class="anim-clouds-container">
        ${getCloudSVG('c1')}
        ${getCloudSVG('c2')}
      </div>
    `;
  } else if (theme === 'cloudy') {
    // Generate Drifting Clouds SVG
    animViewport.innerHTML = `
      <div class="anim-clouds-container">
        ${getCloudSVG('c1')}
        ${getCloudSVG('c2')}
        ${getCloudSVG('c3')}
      </div>
    `;
  } else if (theme === 'rainy' || theme === 'stormy') {
    // Rain Particles + Clouds
    const cloudsHTML = `
      <div class="anim-clouds-container">
        ${getCloudSVG('c1')}
        ${getCloudSVG('c2')}
      </div>
    `;
    const rainContainer = document.createElement('div');
    rainContainer.className = 'rain-container';

    // Populate rain drops dynamically
    const count = theme === 'stormy' ? 70 : 45;
    for (let i = 0; i < count; i++) {
      const drop = document.createElement('div');
      drop.className = 'rain-drop';
      drop.style.left = `${Math.random() * 100}vw`;
      drop.style.top = `-${Math.random() * 50}px`;
      drop.style.animationDelay = `${Math.random() * 2}s`;
      drop.style.animationDuration = `${0.6 + Math.random() * 0.7}s`;
      rainContainer.appendChild(drop);
    }

    animViewport.innerHTML = cloudsHTML;
    animViewport.appendChild(rainContainer);
  } else if (theme === 'snowy') {
    // Snowy drifting particles
    const snowContainer = document.createElement('div');
    snowContainer.className = 'snow-container';

    const count = 40;
    for (let i = 0; i < count; i++) {
      const flake = document.createElement('div');
      flake.className = 'snow-flake';
      const size = 2 + Math.random() * 5;
      flake.style.width = `${size}px`;
      flake.style.height = `${size}px`;
      flake.style.left = `${Math.random() * 100}vw`;
      flake.style.top = `-${Math.random() * 20}px`;
      flake.style.animationDelay = `${Math.random() * 4}s`;
      flake.style.animationDuration = `${2.5 + Math.random() * 3}s`;
      snowContainer.appendChild(flake);
    }
    animViewport.appendChild(snowContainer);
  }
}

// Generate customizable cloud SVG
function getCloudSVG(customClass) {
  return `
    <svg class="cloud-svg ${customClass}" viewBox="0 0 100 60" version="1.1" xmlns="http://www.w3.org/2000/svg">
      <path d="M 20,40 
               A 15,15 0 0,1 32,18 
               A 22,22 0 0,1 70,18 
               A 15,15 0 0,1 80,40 
               A 12,12 0 0,1 70,52 
               L 30,52 
               A 12,12 0 0,1 20,40 Z" />
    </svg>
  `;
}

// --- UTILITY LOAD/ERROR SWAP ACTIONS ---
function showLoading(show) {
  if (show) {
    loadingSpinner.classList.remove('hidden');
    dashboard.classList.add('hidden');
    hideError();
  } else {
    loadingSpinner.classList.add('hidden');
  }
}

function showError(title, msg) {
  errorTitle.textContent = title;
  errorMessage.textContent = msg;
  errorCard.classList.remove('hidden');
  dashboard.classList.add('hidden');
}

function hideError() {
  errorCard.classList.add('hidden');
}

errorClose.addEventListener('click', () => {
  hideError();
  // If we had weather loaded, swap back
  if (locName.textContent !== '--') {
    dashboard.classList.remove('hidden');
  }
});

// --- DEFAULT INITIAL STATE LOADING ---
// Defaults to loading user's current city or falling back to a global main capital (London)
window.addEventListener('load', () => {
  // Trigger Geolocation instantly or load London as default
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        loadWeatherData(pos.coords.latitude, pos.coords.longitude, 'My Location');
      },
      () => {
        // Fallback default
        loadWeatherData(51.5074, -0.1278, 'London, United Kingdom');
      },
      { timeout: 4000 }
    );
  } else {
    loadWeatherData(51.5074, -0.1278, 'London, United Kingdom');
  }
});
