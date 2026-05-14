/* ========================================
   TIMEZONE DATA WITH COUNTRY CODES (ALPHABETICALLY SORTED)
   ======================================== */
const timezones = [
    {
        country: "Argentina",
        city: "Buenos Aires",
        countryCode: "ar",
        timezone: "America/Argentina/Buenos_Aires",
        utcOffset: -3
    },
    {
        country: "Australia",
        city: "Sydney",
        countryCode: "au",
        timezone: "Australia/Sydney",
        utcOffset: 10
    },
    {
        country: "Bangladesh",
        city: "Dhaka",
        countryCode: "bd",
        timezone: "Asia/Dhaka",
        utcOffset: 6
    },
    {
        country: "Brazil",
        city: "São Paulo",
        countryCode: "br",
        timezone: "America/Sao_Paulo",
        utcOffset: -3
    },
    {
        country: "Canada",
        city: "Toronto",
        countryCode: "ca",
        timezone: "America/Toronto",
        utcOffset: -5
    },
    {
        country: "China",
        city: "Beijing",
        countryCode: "cn",
        timezone: "Asia/Shanghai",
        utcOffset: 8
    },
    {
        country: "Egypt",
        city: "Cairo",
        countryCode: "eg",
        timezone: "Africa/Cairo",
        utcOffset: 2
    },
    {
        country: "France",
        city: "Paris",
        countryCode: "fr",
        timezone: "Europe/Paris",
        utcOffset: 1
    },
    {
        country: "Germany",
        city: "Berlin",
        countryCode: "de",
        timezone: "Europe/Berlin",
        utcOffset: 1
    },
    {
        country: "Greece",
        city: "Athens",
        countryCode: "gr",
        timezone: "Europe/Athens",
        utcOffset: 2
    },
    {
        country: "India",
        city: "New Delhi",
        countryCode: "in",
        timezone: "Asia/Kolkata",
        utcOffset: 5.5
    },
    {
        country: "Indonesia",
        city: "Jakarta",
        countryCode: "id",
        timezone: "Asia/Jakarta",
        utcOffset: 7
    },
    {
        country: "Ireland",
        city: "Dublin",
        countryCode: "ie",
        timezone: "Europe/Dublin",
        utcOffset: 0
    },
    {
        country: "Italy",
        city: "Rome",
        countryCode: "it",
        timezone: "Europe/Rome",
        utcOffset: 1
    },
    {
        country: "Japan",
        city: "Tokyo",
        countryCode: "jp",
        timezone: "Asia/Tokyo",
        utcOffset: 9
    },
    {
        country: "Kenya",
        city: "Nairobi",
        countryCode: "ke",
        timezone: "Africa/Nairobi",
        utcOffset: 3
    },
    {
        country: "Malaysia",
        city: "Kuala Lumpur",
        countryCode: "my",
        timezone: "Asia/Kuala_Lumpur",
        utcOffset: 8
    },
    {
        country: "Mexico",
        city: "Mexico City",
        countryCode: "mx",
        timezone: "America/Mexico_City",
        utcOffset: -6
    },
    {
        country: "Netherlands",
        city: "Amsterdam",
        countryCode: "nl",
        timezone: "Europe/Amsterdam",
        utcOffset: 1
    },
    {
        country: "New Zealand",
        city: "Auckland",
        countryCode: "nz",
        timezone: "Pacific/Auckland",
        utcOffset: 12
    },
    {
        country: "Nigeria",
        city: "Lagos",
        countryCode: "ng",
        timezone: "Africa/Lagos",
        utcOffset: 1
    },
    {
        country: "Norway",
        city: "Oslo",
        countryCode: "no",
        timezone: "Europe/Oslo",
        utcOffset: 1
    },
    {
        country: "Pakistan",
        city: "Karachi",
        countryCode: "pk",
        timezone: "Asia/Karachi",
        utcOffset: 5
    },
    {
        country: "Philippines",
        city: "Manila",
        countryCode: "ph",
        timezone: "Asia/Manila",
        utcOffset: 8
    },
    {
        country: "Poland",
        city: "Warsaw",
        countryCode: "pl",
        timezone: "Europe/Warsaw",
        utcOffset: 1
    },
    {
        country: "Portugal",
        city: "Lisbon",
        countryCode: "pt",
        timezone: "Europe/Lisbon",
        utcOffset: 0
    },
    {
        country: "Russia",
        city: "Moscow",
        countryCode: "ru",
        timezone: "Europe/Moscow",
        utcOffset: 3
    },
    {
        country: "Saudi Arabia",
        city: "Riyadh",
        countryCode: "sa",
        timezone: "Asia/Riyadh",
        utcOffset: 3
    },
    {
        country: "Singapore",
        city: "Singapore",
        countryCode: "sg",
        timezone: "Asia/Singapore",
        utcOffset: 8
    },
    {
        country: "South Africa",
        city: "Johannesburg",
        countryCode: "za",
        timezone: "Africa/Johannesburg",
        utcOffset: 2
    },
    {
        country: "South Korea",
        city: "Seoul",
        countryCode: "kr",
        timezone: "Asia/Seoul",
        utcOffset: 9
    },
    {
        country: "Spain",
        city: "Madrid",
        countryCode: "es",
        timezone: "Europe/Madrid",
        utcOffset: 1
    },
    {
        country: "Sri Lanka",
        city: "Colombo",
        countryCode: "lk",
        timezone: "Asia/Colombo",
        utcOffset: 5.5
    },
    {
        country: "Sweden",
        city: "Stockholm",
        countryCode: "se",
        timezone: "Europe/Stockholm",
        utcOffset: 1
    },
    {
        country: "Switzerland",
        city: "Zurich",
        countryCode: "ch",
        timezone: "Europe/Zurich",
        utcOffset: 1
    },
    {
        country: "Thailand",
        city: "Bangkok",
        countryCode: "th",
        timezone: "Asia/Bangkok",
        utcOffset: 7
    },
    {
        country: "Turkey",
        city: "Istanbul",
        countryCode: "tr",
        timezone: "Europe/Istanbul",
        utcOffset: 3
    },
    {
        country: "United Arab Emirates",
        city: "Dubai",
        countryCode: "ae",
        timezone: "Asia/Dubai",
        utcOffset: 4
    },
    {
        country: "United Kingdom",
        city: "London",
        countryCode: "gb",
        timezone: "Europe/London",
        utcOffset: 0
    },
    {
        country: "United States",
        city: "New York",
        countryCode: "us",
        timezone: "America/New_York",
        utcOffset: -5
    },
    {
        country: "Vietnam",
        city: "Ho Chi Minh",
        countryCode: "vn",
        timezone: "Asia/Ho_Chi_Minh",
        utcOffset: 7
    }
];

/* ========================================
   DOM ELEMENTS
   ======================================== */
const timerGrid = document.getElementById("timerGrid");
const searchInput = document.getElementById("searchInput");
const backBtn = document.getElementById("backBtn");

/* ========================================
   INITIALIZATION - RUNS WHEN PAGE LOADS
   ======================================== */
function init() {
    renderTimezones();
    setInterval(updateAllTimes, 1000);
    setupSearch();
    setupBackButton();
}

/* ========================================
   SETUP BACK BUTTON FUNCTIONALITY
   ======================================== */
function setupBackButton() {
    backBtn.addEventListener("click", goBack);
}

/* ========================================
   GO BACK - CLEAR SEARCH AND SHOW ALL
   ======================================== */
function goBack() {
    searchInput.value = "";
    renderTimezones();
    backBtn.classList.remove("active");
    searchInput.focus();
}

/* ========================================
   GET FLAG IMAGE URL WITH MULTIPLE SOURCES
   ======================================== */
function getFlagUrl(countryCode) {
    const cc = countryCode.toLowerCase();
    return `https://flagcdn.com/w320/${cc}.png`;
}

/* ========================================
   RENDER ALL TIMEZONE CARDS
   ======================================== */
function renderTimezones() {
    timerGrid.innerHTML = "";

    timezones.forEach((tz) => {
        const card = createTimerCard(tz);
        timerGrid.appendChild(card);
    });
}

/* ========================================
   CREATE INDIVIDUAL TIMER CARD ELEMENT
   ======================================== */
function createTimerCard(tzData) {
    const card = document.createElement("div");
    card.className = "timer-card";
    card.dataset.country = tzData.country.toLowerCase();
    card.dataset.city = tzData.city.toLowerCase();

    const time = getTimeInTimezone(tzData.timezone);
    const dateStr = getFormattedDate(tzData.timezone);
    const utcOffsetStr = formatUTCOffset(tzData.utcOffset);

    card.innerHTML = `
        <div class="flag-container">
            <div class="flag-loading"></div>
            <img 
                src="" 
                alt="${tzData.country} Flag" 
                class="flag-image"
                data-country-code="${tzData.countryCode}"
                loading="lazy"
            >
        </div>
        
        <div class="card-content">
            <div class="card-header">
                <div class="country-info">
                    <h2>${tzData.country}</h2>
                    <p>${tzData.city}</p>
                </div>
            </div>
            
            <div class="time-display">
                <div class="time" data-timezone="${tzData.timezone}">${time}</div>
                <div class="date">${dateStr}</div>
            </div>
            
            <div class="timezone-info">
                <span class="timezone-label">UTC Offset:</span>
                <span class="utc-offset">${utcOffsetStr}</span>
            </div>
        </div>
    `;

    // Load flag image after card is created
    setTimeout(() => {
        loadFlagImage(card, tzData.countryCode);
    }, 100);

    return card;
}

/* ========================================
   LOAD FLAG IMAGE WITH FALLBACK SOURCES
   ======================================== */
function loadFlagImage(card, countryCode) {
    const flagImg = card.querySelector(".flag-image");
    const flagContainer = card.querySelector(".flag-container");
    const countryCodeLower = countryCode.toLowerCase();

    // Array of flag URL sources in priority order
    const flagSources = [
        // Source 1: Flag CDN (high quality)
        `https://flagcdn.com/w320/${countryCodeLower}.png`,
        
        // Source 2: Countryflagsapi
        `https://countryflagsapi.com/png/${countryCodeLower}`,
        
        // Source 3: Unpkg flag-icons
        `https://unpkg.com/flag-icons@6.11.0/flags/4x3/${countryCodeLower}.svg`,
        
        // Source 4: GitHub backup
        `https://raw.githubusercontent.com/hjnilsson/country-flags/master/png100px/${countryCodeLower.toUpperCase()}.png`
    ];

    let sourceIndex = 0;

    // Function to try loading next source
    function tryNextSource() {
        if (sourceIndex < flagSources.length) {
            const src = flagSources[sourceIndex];
            flagImg.src = src;
            sourceIndex++;
        } else {
            // All sources failed, show fallback
            showFallback(card);
        }
    }

    // Image loaded successfully
    flagImg.onload = () => {
        flagContainer.querySelector(".flag-loading").style.display = "none";
    };

    // Try next source if current fails
    flagImg.onerror = () => {
        tryNextSource();
    };

    // Start loading with first source
    tryNextSource();
}

/* ========================================
   SHOW FALLBACK IF ALL SOURCES FAIL
   ======================================== */
function showFallback(card) {
    const flagContainer = card.querySelector(".flag-container");
    const countryName = card.querySelector(".country-info h2").textContent;
    
    flagContainer.querySelector(".flag-loading").style.display = "none";
    flagContainer.querySelector(".flag-image").style.display = "none";
    
    flagContainer.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
    flagContainer.style.display = "flex";
    flagContainer.style.alignItems = "center";
    flagContainer.style.justifyContent = "center";
    flagContainer.innerHTML = `<span style="color: white; font-size: 2em; text-align: center; font-weight: bold;">${countryName}</span>`;
}

/* ========================================
   GET CURRENT TIME IN SPECIFIC TIMEZONE
   ======================================== */
function getTimeInTimezone(timezone) {
    try {
        const time = new Date().toLocaleTimeString("en-US", {
            timeZone: timezone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        });
        return time;
    } catch (e) {
        return "00:00:00";
    }
}

/* ========================================
   GET FORMATTED DATE FOR TIMEZONE
   ======================================== */
function getFormattedDate(timezone) {
    try {
        const date = new Date().toLocaleDateString("en-US", {
            timeZone: timezone,
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric"
        });
        return date;
    } catch (e) {
        return "N/A";
    }
}

/* ========================================
   FORMAT UTC OFFSET STRING
   ======================================== */
function formatUTCOffset(offset) {
    const sign = offset >= 0 ? "+" : "";
    const hours = Math.floor(Math.abs(offset));
    const minutes = Math.round((Math.abs(offset) % 1) * 60);

    const hoursStr = String(hours).padStart(2, "0");
    const minutesStr = String(minutes).padStart(2, "0");

    return `UTC ${sign}${hoursStr}:${minutesStr}`;
}

/* ========================================
   UPDATE ALL TIME DISPLAYS EVERY SECOND
   ======================================== */
function updateAllTimes() {
    const timeElements = document.querySelectorAll(".time");

    timeElements.forEach((element) => {
        const timezone = element.dataset.timezone;
        const newTime = getTimeInTimezone(timezone);
        element.textContent = newTime;
    });
}

/* ========================================
   SETUP SEARCH EVENT LISTENER
   ======================================== */
function setupSearch() {
    searchInput.addEventListener("input", handleSearch);
}

/* ========================================
   HANDLE SEARCH AND FILTER CARDS
   ======================================== */
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const cards = document.querySelectorAll(".timer-card");

    let hasVisibleCards = false;

    cards.forEach((card) => {
        const country = card.dataset.country;
        const city = card.dataset.city;

        if (country.includes(searchTerm) || city.includes(searchTerm)) {
            card.classList.remove("hidden");
            hasVisibleCards = true;
        } else {
            card.classList.add("hidden");
        }
    });

    // Show back button when searching
    if (searchTerm.length > 0) {
        backBtn.classList.add("active");
    } else {
        backBtn.classList.remove("active");
    }

    // Show no results message
    if (!hasVisibleCards && searchTerm.length > 0) {
        timerGrid.innerHTML = `
            <div class="no-results">
                <h3>No countries found</h3>
                <p>Try searching with different keywords or click Back</p>
            </div>
        `;
    }
}

/* ========================================
   START APP WHEN PAGE LOADS
   ======================================== */
document.addEventListener("DOMContentLoaded", init);