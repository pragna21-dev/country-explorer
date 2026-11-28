const searchForm = document.getElementById("searchForm");
const countryInput = document.getElementById("countryInput");
const searchBtn = document.getElementById("searchBtn");

const statusMessage = document.getElementById("status");
const countryList = document.getElementById("countryList");
//const API_URL = "https://restcountries.com/v3.1/all?fields=name,flags,capital,population,region,languages";
const API_URL = "https://api.restcountries.com/countries/v5";
// const API_URL = 'https://api.restcountries.com/countries/v5?limit=100&response_fields=names.common,flag.emoji,flag.url_png,flag.description,capitals,region,population,languages";
