// === Konstanter ===
const LOCATIONS = {
  palma: { name: 'Palma de Mallorca', lat: 39.57, lon: 2.65 },
  stavsnas: { name: 'Stavsnäs', lat: 59.29, lon: 18.69 },
};

const THRESHOLDS = {
  wind: { warn: 10, danger: 15 },
  rain: { warn: 20, danger: 40 },
};

const UPDATE_INTERVAL = 15 * 60 * 1000;

// === Väderikoner (SVG) ===
const WEATHER_ICONS = {
  sun: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="20" fill="#FFD54F"/>
    <g stroke="#FFD54F" stroke-width="3" stroke-linecap="round">
      <line x1="50" y1="10" x2="50" y2="20"/>
      <line x1="50" y1="80" x2="50" y2="90"/>
      <line x1="10" y1="50" x2="20" y2="50"/>
      <line x1="80" y1="50" x2="90" y2="50"/>
      <line x1="21.7" y1="21.7" x2="28.8" y2="28.8"/>
      <line x1="71.2" y1="71.2" x2="78.3" y2="78.3"/>
      <line x1="78.3" y1="21.7" x2="71.2" y2="28.8"/>
      <line x1="28.8" y1="71.2" x2="21.7" y2="78.3"/>
    </g>
  </svg>`,

  partlyCloudy: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="38" cy="35" r="16" fill="#FFD54F"/>
    <g stroke="#FFD54F" stroke-width="2.5" stroke-linecap="round">
      <line x1="38" y1="8" x2="38" y2="15"/>
      <line x1="38" y1="55" x2="38" y2="58"/>
      <line x1="14" y1="35" x2="18" y2="35"/>
      <line x1="16" y1="16" x2="20.5" y2="20.5"/>
      <line x1="60" y1="16" x2="55.5" y2="20.5"/>
    </g>
    <path d="M30 72 Q30 58 44 58 Q44 48 56 48 Q68 48 70 58 Q82 58 82 68 Q82 78 72 78 L38 78 Q28 78 28 72 Z" fill="#B0BEC5"/>
  </svg>`,

  cloudy: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 68 Q22 52 38 52 Q40 40 54 40 Q68 40 70 52 Q84 52 84 64 Q84 76 72 76 L32 76 Q22 76 22 68 Z" fill="#B0BEC5"/>
    <path d="M14 80 Q14 68 28 68 Q28 64 34 62" stroke="#90A4AE" stroke-width="2" fill="none"/>
  </svg>`,

  rain: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 55 Q22 40 36 40 Q38 28 52 28 Q66 28 68 40 Q82 40 82 52 Q82 64 70 64 L32 64 Q22 64 22 55 Z" fill="#78909C"/>
    <g stroke="#4FC3F7" stroke-width="2.5" stroke-linecap="round">
      <line x1="35" y1="70" x2="31" y2="82"/>
      <line x1="50" y1="70" x2="46" y2="82"/>
      <line x1="65" y1="70" x2="61" y2="82"/>
    </g>
  </svg>`,

  heavyRain: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 50 Q22 35 36 35 Q38 23 52 23 Q66 23 68 35 Q82 35 82 47 Q82 59 70 59 L32 59 Q22 59 22 50 Z" fill="#546E7A"/>
    <g stroke="#4FC3F7" stroke-width="2.5" stroke-linecap="round">
      <line x1="30" y1="65" x2="24" y2="80"/>
      <line x1="42" y1="65" x2="36" y2="80"/>
      <line x1="54" y1="65" x2="48" y2="80"/>
      <line x1="66" y1="65" x2="60" y2="80"/>
      <line x1="36" y1="82" x2="32" y2="92"/>
      <line x1="54" y1="82" x2="50" y2="92"/>
    </g>
  </svg>`,

  snow: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 55 Q22 40 36 40 Q38 28 52 28 Q66 28 68 40 Q82 40 82 52 Q82 64 70 64 L32 64 Q22 64 22 55 Z" fill="#78909C"/>
    <g fill="#E0E0E0">
      <circle cx="35" cy="76" r="3"/>
      <circle cx="50" cy="72" r="3"/>
      <circle cx="65" cy="78" r="3"/>
      <circle cx="42" cy="86" r="2.5"/>
      <circle cx="58" cy="88" r="2.5"/>
    </g>
  </svg>`,

  thunder: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 48 Q22 33 36 33 Q38 21 52 21 Q66 21 68 33 Q82 33 82 45 Q82 57 70 57 L32 57 Q22 57 22 48 Z" fill="#546E7A"/>
    <polygon points="52,60 42,78 48,78 44,95 60,73 53,73 58,60" fill="#FFD54F"/>
  </svg>`,

  fog: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#90A4AE" stroke-width="4" stroke-linecap="round">
      <line x1="20" y1="35" x2="80" y2="35"/>
      <line x1="25" y1="48" x2="75" y2="48"/>
      <line x1="20" y1="61" x2="80" y2="61"/>
      <line x1="30" y1="74" x2="70" y2="74"/>
    </g>
  </svg>`,

  drizzle: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 55 Q22 40 36 40 Q38 28 52 28 Q66 28 68 40 Q82 40 82 52 Q82 64 70 64 L32 64 Q22 64 22 55 Z" fill="#90A4AE"/>
    <g stroke="#4FC3F7" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 4">
      <line x1="35" y1="70" x2="33" y2="82"/>
      <line x1="50" y1="70" x2="48" y2="82"/>
      <line x1="65" y1="70" x2="63" y2="82"/>
    </g>
  </svg>`,
};

// === WMO väderkod → ikon + beskrivning ===
function weatherFromCode(code) {
  if (code === 0) return { icon: 'sun', label: 'Klart' };
  if (code === 1) return { icon: 'sun', label: 'Mestadels klart' };
  if (code === 2) return { icon: 'partlyCloudy', label: 'Halvklart' };
  if (code === 3) return { icon: 'cloudy', label: 'Mulet' };
  if (code === 45 || code === 48) return { icon: 'fog', label: 'Dimma' };
  if (code >= 51 && code <= 57) return { icon: 'drizzle', label: 'Duggregn' };
  if (code >= 61 && code <= 65) return { icon: 'rain', label: 'Regn' };
  if (code >= 66 && code <= 67) return { icon: 'rain', label: 'Underkylt regn' };
  if (code >= 71 && code <= 77) return { icon: 'snow', label: 'Snö' };
  if (code >= 80 && code <= 82) return { icon: 'heavyRain', label: 'Regnskurar' };
  if (code >= 85 && code <= 86) return { icon: 'snow', label: 'Snöbyar' };
  if (code >= 95) return { icon: 'thunder', label: 'Åska' };
  return { icon: 'cloudy', label: 'Molnigt' };
}

function getWeatherSvg(iconName) {
  return WEATHER_ICONS[iconName] || WEATHER_ICONS.cloudy;
}

// === State ===
const state = { data: {} };

// === DOM ===
const warningsBanner = document.getElementById('warnings-banner');
const loadingEl = document.getElementById('loading');
const updatedAt = document.getElementById('updated-at');

// === API ===
function buildUrl(loc) {
  const params = new URLSearchParams({
    latitude: loc.lat,
    longitude: loc.lon,
    current: 'temperature_2m,wind_speed_10m,precipitation,weather_code',
    hourly: 'temperature_2m,wind_speed_10m,precipitation,weather_code',
    daily: 'precipitation_sum,rain_sum,wind_speed_10m_max,weather_code',
    forecast_days: 3,
    wind_speed_unit: 'ms',
    timezone: 'auto',
  });
  return `https://api.open-meteo.com/v1/forecast?${params}`;
}

async function fetchWeather(key, loc) {
  const res = await fetch(buildUrl(loc));
  if (!res.ok) throw new Error(`API-fel: ${res.status}`);
  return { key, data: await res.json() };
}

async function fetchAllLocations() {
  const results = await Promise.allSettled(
    Object.entries(LOCATIONS).map(([key, loc]) => fetchWeather(key, loc))
  );
  for (const result of results) {
    if (result.status === 'fulfilled') {
      state.data[result.value.key] = result.value.data;
    }
  }
}

// === Varningssystem ===
function checkWarnings(data, locationName) {
  const warnings = [];
  if (!data?.daily) return warnings;

  const { daily } = data;
  for (let i = 0; i < daily.time.length; i++) {
    const date = formatDateShort(daily.time[i]);
    const wind = daily.wind_speed_10m_max[i];
    const rain = daily.precipitation_sum[i];

    if (wind >= THRESHOLDS.wind.danger) {
      warnings.push({ level: 'red', text: `${locationName}: Kraftig vind ${wind.toFixed(0)} m/s ${date}` });
    } else if (wind >= THRESHOLDS.wind.warn) {
      warnings.push({ level: 'orange', text: `${locationName}: Hård vind ${wind.toFixed(0)} m/s ${date}` });
    }

    if (rain >= THRESHOLDS.rain.danger) {
      warnings.push({ level: 'red', text: `${locationName}: Skyfall ${rain.toFixed(0)} mm ${date}` });
    } else if (rain >= THRESHOLDS.rain.warn) {
      warnings.push({ level: 'orange', text: `${locationName}: Kraftigt regn ${rain.toFixed(0)} mm ${date}` });
    }
  }
  return warnings;
}

function renderWarnings() {
  const allWarnings = [];
  for (const [key, loc] of Object.entries(LOCATIONS)) {
    if (state.data[key]) {
      allWarnings.push(...checkWarnings(state.data[key], loc.name));
    }
  }

  if (allWarnings.length === 0) {
    warningsBanner.innerHTML = '<div class="warning-item safe"><span class="safe-icon"></span>Inga varningar</div>';
    return;
  }

  allWarnings.sort((a, b) => (a.level === 'red' ? 0 : 1) - (b.level === 'red' ? 0 : 1));

  warningsBanner.innerHTML = allWarnings
    .map(w => `<div class="warning-item ${w.level}"><span class="warning-icon"></span>${w.text}</div>`)
    .join('');
}

// === Rendering: En plats ===
function renderLocation(key) {
  const section = document.getElementById(`location-${key}`);
  const data = state.data[key];
  const loc = LOCATIONS[key];

  if (!data) {
    section.innerHTML = `<h2 class="location-header">${loc.name}</h2><div class="error">Kunde inte ladda data</div>`;
    return;
  }

  const { current } = data;
  const weather = weatherFromCode(current.weather_code);
  const wind = current.wind_speed_10m;
  const precip = current.precipitation;

  let windClass = '';
  if (wind >= THRESHOLDS.wind.danger) windClass = 'danger';
  else if (wind >= THRESHOLDS.wind.warn) windClass = 'warn';

  // Aktuellt väder-kort
  let html = `
    <h2 class="location-header">${loc.name}</h2>
    <div class="current-card">
      <div class="weather-icon-wrap">${getWeatherSvg(weather.icon)}</div>
      <div class="current-info">
        <div class="temperature">${current.temperature_2m.toFixed(1)}<span>°C</span></div>
        <div class="condition">${weather.label}</div>
        <div class="current-stats">
          <div class="current-stat">
            <span class="label">Vind</span>
            <span class="value ${windClass}">${wind.toFixed(1)} m/s</span>
          </div>
          <div class="current-stat">
            <span class="label">Nederbörd</span>
            <span class="value">${precip.toFixed(1)} mm</span>
          </div>
        </div>
      </div>
    </div>
  `;

  // Prognos
  const days = groupHourlyByDay(data.hourly);
  const dailyData = data.daily;

  html += '<div class="forecast">';
  html += Object.entries(days).map(([dateKey, day], index) => {
    const minTemp = Math.min(...day.temps).toFixed(0);
    const maxTemp = Math.max(...day.temps).toFixed(0);
    const maxWind = dailyData.wind_speed_10m_max[index] ?? Math.max(...day.winds);
    const totalRain = dailyData.precipitation_sum[index] ?? day.precips.reduce((s, v) => s + v, 0);
    const dayWeather = weatherFromCode(dailyData.weather_code[index]);

    let wCls = '';
    if (maxWind >= THRESHOLDS.wind.danger) wCls = 'danger';
    else if (maxWind >= THRESHOLDS.wind.warn) wCls = 'warn';

    let rCls = '';
    if (totalRain >= THRESHOLDS.rain.danger) rCls = 'danger';
    else if (totalRain >= THRESHOLDS.rain.warn) rCls = 'warn';

    const hourlyRows = day.hours.map((h, i) => {
      const hour = h.slice(11, 16);
      let hwCls = '';
      if (day.winds[i] >= THRESHOLDS.wind.danger) hwCls = 'danger';
      else if (day.winds[i] >= THRESHOLDS.wind.warn) hwCls = 'warn';

      return `
        <div class="hour-cell">${hour}</div>
        <div class="hour-cell">${day.temps[i].toFixed(0)}°</div>
        <div class="hour-cell ${hwCls}">${day.winds[i].toFixed(1)}</div>
        <div class="hour-cell">${day.precips[i].toFixed(1)}</div>
      `;
    }).join('');

    return `
      <div class="forecast-day" data-day="${dateKey}">
        <div class="forecast-summary">
          <div class="forecast-icon">${getWeatherSvg(dayWeather.icon)}</div>
          <div class="forecast-date">${formatDayName(dateKey)}</div>
          <div class="forecast-temps">${maxTemp}° <span class="low">${minTemp}°</span></div>
          <div class="forecast-wind ${wCls}">${maxWind.toFixed(0)} m/s</div>
          <div class="forecast-rain ${rCls}">${totalRain.toFixed(0)} mm</div>
          <div class="forecast-expand">▼</div>
        </div>
        <div class="hourly-detail">
          <div class="hourly-grid">
            <div class="hour-header">Tid</div>
            <div class="hour-header">Temp</div>
            <div class="hour-header">Vind</div>
            <div class="hour-header">Regn</div>
            ${hourlyRows}
          </div>
        </div>
      </div>
    `;
  }).join('');
  html += '</div>';

  section.innerHTML = html;

  // Expand/collapse
  section.querySelectorAll('.forecast-day').forEach(el => {
    el.addEventListener('click', () => el.classList.toggle('open'));
  });
}

// === Hjälpfunktioner ===
function groupHourlyByDay(hourly) {
  const days = {};
  for (let i = 0; i < hourly.time.length; i++) {
    const dateKey = hourly.time[i].slice(0, 10);
    if (!days[dateKey]) {
      days[dateKey] = { temps: [], winds: [], precips: [], hours: [], codes: [] };
    }
    days[dateKey].temps.push(hourly.temperature_2m[i]);
    days[dateKey].winds.push(hourly.wind_speed_10m[i]);
    days[dateKey].precips.push(hourly.precipitation[i]);
    days[dateKey].hours.push(hourly.time[i]);
    days[dateKey].codes.push(hourly.weather_code[i]);
  }
  return days;
}

function formatDayName(dateStr) {
  const date = new Date(dateStr + 'T12:00:00');
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (date.toDateString() === today.toDateString()) return 'Idag';
  if (date.toDateString() === tomorrow.toDateString()) return 'Imorgon';
  return date.toLocaleDateString('sv-SE', { weekday: 'long', day: 'numeric', month: 'short' });
}

function formatDateShort(dateStr) {
  const date = new Date(dateStr + 'T12:00:00');
  return date.toLocaleDateString('sv-SE', { day: 'numeric', month: 'short' });
}

// === Huvudflöde ===
async function update() {
  try {
    await fetchAllLocations();
    loadingEl.style.display = 'none';
    renderWarnings();
    for (const key of Object.keys(LOCATIONS)) {
      renderLocation(key);
    }
    updatedAt.textContent = `Uppdaterat ${new Date().toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' })}`;
  } catch (err) {
    console.error('Uppdateringsfel:', err);
    loadingEl.innerHTML = '<div class="error">Kunde inte hämta väderdata.</div>';
  }
}

update();
setInterval(update, UPDATE_INTERVAL);

// Service worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(err =>
    console.log('SW-registrering misslyckades:', err)
  );
}
