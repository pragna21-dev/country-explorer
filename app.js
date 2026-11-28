const countryInput = document.getElementById("countryInput");
const regionFilter = document.getElementById("regionFilter");

const statusMessage = document.getElementById("status");
const countryList = document.getElementById("countryList");

const API_URL = "https://api.restcountries.com/countries/v5";
const API_KEY = "rc_live_3740c5b1dca14c41835d31ea1ea57f08";

let countries;

function showLoader(container) {
  container.innerHTML = `
    <div class="col-span-full flex justify-center items-center py-10">
      <div class="w-8 h-8 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
    </div>
  `;
}

countryInput.addEventListener("input", (event) => {
  event.preventDefault();
  const searchValue = event.target.value.toLowerCase();
  statusMessage.textContent = "Finding countries...";
  showLoader(countryList);

  if (!searchValue) {
    countryList.innerHTML = "";
    statusMessage.textContent = "";
    displayCountries(countries);
    return;
  }
  const filteredCountries = countries.filter((country) => {
    const countryName = country.names?.common?.toLowerCase() || "";
    return countryName.includes(searchValue);
  });

  if (filteredCountries.length === 0) {
    countryList.innerHTML = `
      <p class="col-span-full text-center text-slate-500 py-8">
        No country found!
      </p>
    `;
    statusMessage.textContent = "";
    return;
  }
  displayCountries(filteredCountries);
});

// Filter when region changes
regionFilter.addEventListener("change", filterCountries);

function filterCountries() {
  const selectedRegion = regionFilter.value.toLowerCase();
  const filteredRegion = countries.filter((element) => {
    const region = element.region.toLowerCase();
    return region.includes(selectedRegion);
  });
  if (filteredRegion.length === 0) {
    countryList.innerHTML = `
      <p class="col-span-full text-center text-slate-500 py-8">
        No region found!
      </p>
    `;
    statusMessage.textContent = "";
    return;
  }

  displayCountries(filteredRegion);
}

async function getCountries() {
  try {
    statusMessage.textContent = "Loading countries...";
    countryList.innerHTML = "";
    showLoader(countryList);
    const response = await fetch(API_URL + "?limit=30&response_fields=names.common,flag,capitals,region,population,languages", {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch countries");
    }
    const result = await response.json();
    countries = result.data.objects;
    statusMessage.textContent = "";
    loadRegions();
    displayCountries(countries);
  } catch (error) {
    countryList.innerHTML = "";
    console.log(error);
  }
}
function loadRegions() {
  const regions = [...new Set(countries.map((country) => country.region))];
  regionFilter.innerHTML = `<option value="">All Regions</option>
  ${regions.map((region) => `<option value="${region}">${region}</option>`).join("")}  
  `;
}
// Display countries dynamically
function displayCountries(countries) {
  countryList.innerHTML = "";
  statusMessage.textContent = "";
  countries.forEach((country) => {
    const name = country.names?.common || "Unknown";
    const flagEmoji = country.flag?.emoji || "";
    const flagImage = country.flag?.url_png || "";
    const capital = country.capitals[0]?.name || "";
    const region = country.region || "Not available";
    const population = country.population?.toLocaleString("en-IN") || "Not available";
    const languages = country.languages?.map((item) => item.name || item.english_name || item.native_name).join(", ") || "Not available";

    const flagContent = flagImage
      ? `<img
       src="${flagImage}"
       alt="${name} flag"
       class="max-w-full max-h-full object-contain"
       onerror="this.onerror=null; this.src='https://placehold.co/600x600?text=No+Flag'"
     >`
      : flagEmoji
        ? `<span class="text-6xl">${flagEmoji}</span>`
        : `<img
         src="https://placehold.co/600x600?text=No+Flag"
         alt="Flag not available"
         class="max-w-full max-h-full object-contain"
       >`;
    const card = document.createElement("div");
    card.className = "overflow-hidden bg-white rounded-xl border border-slate-200 shadow-sm hover:border-purple-700 hover:shadow-md transition p-2";
    card.innerHTML = `
    <div class="h-40  flex items-center justify-center p-1">
        ${flagContent}
      </div>
        <div class="p-1">
        <h2 class="text-lg font-bold text-purple-900 mb-2 text-center">
           ${name}
        </h2>

        <div class="text-sm space-y-1">
        <p><span class="text-slate-500">Capital:</span> <span class="font-semibold">${capital}</span></p>
        <p><span class="text-slate-500">Region:</span> <span class="font-semibold">${region}</span></p>
        <p><span class="text-slate-500">Population:</span> <span class="font-semibold">${population}</span></p>
        <p><span class="text-slate-500">Languages:</span> <span class="font-semibold">${languages}</span></p>
        </div>
        </div>
    `;

    countryList.appendChild(card);
  });
}
//api get
getCountries();
