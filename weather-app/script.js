/* ---------- Config ---------- */

const CURRENT_WEATHER_ENDPOINT = "https://api.open-meteo.com/v1/forecast";
const SEARCH_ENDPOINT = "https://geocoding-api.open-meteo.com/v1/search";
const STORAGE_PREFIX = "082-weather-";

const SUGGESTIONS_DEBOUNCE_MS = 350; // delay before firing a search-as-you-type request
const MIN_QUERY_LENGTH = 2;          // don't query the API for 1-character input
const HISTORY_LIMIT = 5;


/* ---------- DOM references ---------- */

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const suggestionsList = document.getElementById("suggestionsList");

const weatherCard = document.getElementById("weatherCard");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");
const inputError = document.getElementById("inputError");

const historyList = document.getElementById("historyList");
const clearHistory = document.getElementById("clearHistory");

const themeBtn = document.getElementById("themeBtn");

const unitC = document.getElementById("unitC");
const unitF = document.getElementById("unitF");


/* ---------- State ---------- */

let searchHistory = loadHistory();

// Remember the last successful API response so switching °C/°F is instant
// and doesn't need a new network request.
let lastWeatherData = null;

// Preferred temperature unit, persisted in Local Storage. Defaults to C.
let unit = localStorage.getItem(`${STORAGE_PREFIX}unit`) === "F" ? "F" : "C";

// In-flight requests, tracked so a newer request can cancel a stale one
// instead of letting an out-of-order response overwrite the UI.
let weatherController = null;
let suggestionsController = null;

// Search-as-you-type dropdown state.
let currentSuggestions = [];
let activeSuggestionIndex = -1;

function loadHistory() {
    try {
        const saved = JSON.parse(localStorage.getItem(`${STORAGE_PREFIX}history`) ?? "[]");
        return Array.isArray(saved)
            ? saved.filter(city => typeof city === "string").slice(0, HISTORY_LIMIT)
            : [];
    } catch {
        return [];
    }
}


/* ---------- Small utilities ---------- */

function debounce(fn, delay) {

    let timerId = null;

    const debounced = (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };

    debounced.cancel = () => clearTimeout(timerId);

    return debounced;

}


/* ============================================================
   Search-as-you-type (city suggestions)
   ============================================================ */

const debouncedSuggest = debounce(fetchSuggestions, SUGGESTIONS_DEBOUNCE_MS);


cityInput.addEventListener("input", () => {

    inputError.textContent = "";

    const query = cityInput.value.trim();

    if (query.length < MIN_QUERY_LENGTH) {

        debouncedSuggest.cancel();

        if (suggestionsController) {
            suggestionsController.abort();
        }

        hideSuggestions();
        return;

    }

    showSuggestionStatus("Searching...");
    debouncedSuggest(query);

});


cityInput.addEventListener("keydown", (event) => {

    const hasSuggestions = !suggestionsList.hidden && currentSuggestions.length > 0;

    if (event.key === "ArrowDown" && hasSuggestions) {

        event.preventDefault();
        moveActiveSuggestion(1);
        return;

    }

    if (event.key === "ArrowUp" && hasSuggestions) {

        event.preventDefault();
        moveActiveSuggestion(-1);
        return;

    }

    if (event.key === "Escape") {

        hideSuggestions();
        return;

    }

    if (event.key === "Enter") {

        event.preventDefault();

        if (hasSuggestions && activeSuggestionIndex >= 0) {

            selectSuggestion(currentSuggestions[activeSuggestionIndex]);
            return;

        }

        runManualSearch();

    }

});


// Close the dropdown on an outside click.
document.addEventListener("click", (event) => {

    if (!event.target.closest(".search-input-wrapper")) {
        hideSuggestions();
    }

});


async function fetchSuggestions(query) {

    if (suggestionsController) {
        suggestionsController.abort();
    }

    const controller = new AbortController();
    suggestionsController = controller;

    try {

        const response = await fetch(
            `${SEARCH_ENDPOINT}?name=${encodeURIComponent(query)}&count=6&language=en&format=json`,
            { signal: controller.signal }
        );

        const data = await response.json();

        // A newer request may have started and already taken over while
        // this one was in flight — ignore this now-stale response.
        if (suggestionsController !== controller) {
            return;
        }

        if (!response.ok || data.error) {
            throw new Error(data.reason || "City search failed. Please try again.");
        }

        const results = data.results ?? [];

        if (results.length === 0) {
            showSuggestionStatus("No matching cities found.");
            return;
        }

        renderSuggestions(results);

    } catch (error) {

        if (error.name === "AbortError" || suggestionsController !== controller) {
            return;
        }

        showSuggestionStatus(
            error instanceof TypeError
                ? "Couldn't reach the weather service."
                : error.message
        );

    } finally {

        if (suggestionsController === controller) {
            suggestionsController = null;
        }

    }

}


function renderSuggestions(results) {

    currentSuggestions = results;
    activeSuggestionIndex = -1;
    suggestionsList.innerHTML = "";

    results.forEach((place) => {

        const item = document.createElement("li");
        item.setAttribute("role", "option");

        const label = document.createElement("span");
        label.textContent = place.name;
        item.appendChild(label);

        const regionParts = [place.admin1, place.country].filter(Boolean);

        if (regionParts.length > 0) {

            const region = document.createElement("span");
            region.className = "suggestion-region";
            region.textContent = regionParts.join(", ");
            item.appendChild(region);

        }

        item.addEventListener("mousedown", (event) => {

            event.preventDefault();
            selectSuggestion(place);

        });

        suggestionsList.appendChild(item);

    });

    showSuggestions();

}


function showSuggestionStatus(message) {

    currentSuggestions = [];
    activeSuggestionIndex = -1;
    suggestionsList.innerHTML = "";

    const item = document.createElement("li");
    item.className = "suggestion-status";
    item.textContent = message;
    suggestionsList.appendChild(item);

    showSuggestions();

}


function showSuggestions() {

    suggestionsList.hidden = false;
    cityInput.setAttribute("aria-expanded", "true");

}


function hideSuggestions() {

    suggestionsList.hidden = true;
    suggestionsList.innerHTML = "";
    currentSuggestions = [];
    activeSuggestionIndex = -1;
    cityInput.setAttribute("aria-expanded", "false");

}


function moveActiveSuggestion(direction) {

    const items = Array.from(suggestionsList.querySelectorAll("li"));

    if (items.length === 0 || currentSuggestions.length === 0) {
        return;
    }

    if (activeSuggestionIndex >= 0) {
        items[activeSuggestionIndex].classList.remove("highlighted");
    }

    activeSuggestionIndex =
        (activeSuggestionIndex + direction + currentSuggestions.length) % currentSuggestions.length;

    const activeItem = items[activeSuggestionIndex];
    activeItem.classList.add("highlighted");
    activeItem.scrollIntoView({ block: "nearest" });

}


function selectSuggestion(place) {

    cityInput.value = [place.name, place.country].filter(Boolean).join(", ");

    debouncedSuggest.cancel();

    if (suggestionsController) {
        suggestionsController.abort();
    }

    hideSuggestions();

    // Querying by exact coordinates avoids ambiguity between same-named
    // cities in different countries/regions.
    getWeather(place);

}


/* ============================================================
   Manual search (button click / Enter without a suggestion)
   ============================================================ */

searchBtn.addEventListener("click", runManualSearch);


function runManualSearch() {

    debouncedSuggest.cancel();
    hideSuggestions();

    const city = cityInput.value.trim();

    if (city === "") {

        showInputError("Please enter a city name.");
        return;

    }

    getWeather(city);

}


function showInputError(message) {

    inputError.textContent = message;
    errorMessage.textContent = "";
    weatherCard.style.display = "none";

}


/* ============================================================
   Weather fetching & rendering
   ============================================================ */

async function resolveCity(query, signal) {

    if (typeof query === "object" && query !== null) return query;

    const response = await fetch(
        `${SEARCH_ENDPOINT}?name=${encodeURIComponent(query)}&count=1&language=en&format=json`,
        { signal }
    );
    const data = await response.json();

    if (!response.ok || data.error) {
        throw new Error(data.reason || "City search failed. Please try again.");
    }

    const city = data.results?.[0];
    if (!city) throw new Error("City not found. Try a more specific name.");
    return city;

}


async function getWeather(query) {

    if (weatherController) {
        weatherController.abort();
    }

    const controller = new AbortController();
    weatherController = controller;

    loading.style.display = "block";
    weatherCard.style.display = "none";
    errorMessage.textContent = "";
    inputError.textContent = "";
    searchBtn.disabled = true;

    try {

        const place = await resolveCity(query, controller.signal);
        const url = new URL(CURRENT_WEATHER_ENDPOINT);
        url.searchParams.set("latitude", place.latitude);
        url.searchParams.set("longitude", place.longitude);
        url.searchParams.set(
            "current",
            "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,is_day"
        );
        url.searchParams.set("forecast_days", "1");

        const response = await fetch(url, { signal: controller.signal });
        const forecast = await response.json();

        if (!response.ok || forecast.error || !forecast.current) {
            throw new Error(forecast.reason || "Weather data is unavailable. Please try again.");
        }

        const data = { location: place, current: forecast.current };
        lastWeatherData = data;
        displayWeather(data);

        const historyCity = [place.name, place.country].filter(Boolean).join(", ");
        cityInput.value = historyCity;
        saveHistory(historyCity);
        displayHistory(historyCity);

        localStorage.setItem(`${STORAGE_PREFIX}lastCity`, historyCity);

    } catch (error) {

        // A newer search superseded this one — its own handler already
        // owns the loading/error UI, so there's nothing more to do here.
        if (error.name === "AbortError") {
            return;
        }

        weatherCard.style.display = "none";

        if (error instanceof TypeError) {

            // fetch() throws a TypeError on network failure (offline, DNS, CORS, etc.)
            errorMessage.textContent =
                "Couldn't reach the weather service. Check your connection and try again.";

        } else {

            errorMessage.textContent = error.message;

        }

    } finally {

        if (weatherController === controller) {

            loading.style.display = "none";
            searchBtn.disabled = false;
            weatherController = null;

        }

    }

}


function displayWeather(data) {

    cityName.textContent = `${data.location.name}, ${data.location.country}`;

    const isCelsius = unit === "C";
    const celsius = data.current.temperature_2m;
    const temp = isCelsius ? celsius : celsius * 9 / 5 + 32;
    const windSpeed = isCelsius
        ? data.current.wind_speed_10m
        : data.current.wind_speed_10m * 0.621371;
    const weather = describeWeather(data.current.weather_code, data.current.is_day);

    temperature.textContent = `${Math.round(temp * 10) / 10}°${unit}`;
    condition.textContent = weather.description;
    humidity.textContent = `${data.current.relative_humidity_2m}%`;
    wind.textContent = `${Math.round(windSpeed * 10) / 10} ${isCelsius ? "km/h" : "mph"}`;
    weatherIcon.textContent = weather.icon;
    weatherIcon.setAttribute("aria-label", weather.description);

    weatherCard.style.display = "block";

}


function describeWeather(code, isDay) {

    if (code === 0) return { description: "Clear sky", icon: isDay ? "☀️" : "🌙" };
    if (code === 1) return { description: "Mainly clear", icon: isDay ? "🌤️" : "🌙" };
    if (code === 2) return { description: "Partly cloudy", icon: "⛅" };
    if (code === 3) return { description: "Overcast", icon: "☁️" };
    if (code === 45 || code === 48) return { description: "Fog", icon: "🌫️" };
    if ([51, 53, 55, 56, 57].includes(code)) return { description: "Drizzle", icon: "🌦️" };
    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { description: "Rain", icon: "🌧️" };
    if ([71, 73, 75, 77, 85, 86].includes(code)) return { description: "Snow", icon: "❄️" };
    if ([95, 96, 97, 99].includes(code)) return { description: "Thunderstorm", icon: "⛈️" };
    return { description: "Current conditions", icon: "🌡️" };

}


/* ============================================================
   Unit toggle (°C / °F)
   ============================================================ */

unitC.addEventListener("click", () => setUnit("C"));
unitF.addEventListener("click", () => setUnit("F"));


function setUnit(newUnit) {

    unit = newUnit;
    localStorage.setItem(`${STORAGE_PREFIX}unit`, unit);

    unitC.classList.toggle("active", unit === "C");
    unitF.classList.toggle("active", unit === "F");
    unitC.setAttribute("aria-pressed", String(unit === "C"));
    unitF.setAttribute("aria-pressed", String(unit === "F"));

    if (lastWeatherData) {
        displayWeather(lastWeatherData);
    }

}


/* ============================================================
   Theme toggle (light / dark)
   ============================================================ */

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem(`${STORAGE_PREFIX}theme`, "dark");
        themeBtn.textContent = "☀️";
        themeBtn.setAttribute("aria-label", "Switch to light mode");

    } else {

        localStorage.setItem(`${STORAGE_PREFIX}theme`, "light");
        themeBtn.textContent = "🌙";
        themeBtn.setAttribute("aria-label", "Switch to dark mode");

    }

});


/* ============================================================
   Recent search history
   ============================================================ */

function saveHistory(city) {

    searchHistory = searchHistory.filter(
        (item) => item.toLowerCase() !== city.toLowerCase()
    );

    searchHistory.unshift(city);

    if (searchHistory.length > HISTORY_LIMIT) {
        searchHistory.pop();
    }

    localStorage.setItem(`${STORAGE_PREFIX}history`, JSON.stringify(searchHistory));

}


function displayHistory(activeCity = null) {

    historyList.innerHTML = "";

    if (searchHistory.length === 0) {

        const emptyItem = document.createElement("li");

        emptyItem.textContent = "No recent searches yet.";
        emptyItem.style.cursor = "default";
        emptyItem.style.opacity = "0.6";

        historyList.appendChild(emptyItem);
        return;

    }

    searchHistory.forEach((city) => {

        const listItem = document.createElement("li");
        listItem.textContent = city;

        if (activeCity && city.toLowerCase() === activeCity.toLowerCase()) {
            listItem.classList.add("active");
        }

        listItem.addEventListener("click", () => {

            cityInput.value = city;
            hideSuggestions();
            getWeather(city);

        });

        historyList.appendChild(listItem);

    });

}


clearHistory.addEventListener("click", () => {

    searchHistory = [];
    localStorage.removeItem(`${STORAGE_PREFIX}history`);
    displayHistory();

});


/*  Init */

document.addEventListener("DOMContentLoaded", () => {

    displayHistory();

    const savedTheme = localStorage.getItem(`${STORAGE_PREFIX}theme`);

    if (savedTheme === "dark") {

        document.body.classList.add("dark");
        themeBtn.textContent = "☀️";
        themeBtn.setAttribute("aria-label", "Switch to light mode");

    }

    unitC.classList.toggle("active", unit === "C");
    unitF.classList.toggle("active", unit === "F");
    unitC.setAttribute("aria-pressed", String(unit === "C"));
    unitF.setAttribute("aria-pressed", String(unit === "F"));

    const lastCity = localStorage.getItem(`${STORAGE_PREFIX}lastCity`);

    if (lastCity) {

        cityInput.value = lastCity;
        getWeather(lastCity);

    }

});
