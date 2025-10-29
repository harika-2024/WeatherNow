# WeatherNow
# 🌤 Weather Now — Open-Meteo Weather App



A simple, responsive weather application built using *HTML, **CSS, and **JavaScript* that fetches live weather data using the *Open-Meteo API*.



This project allows users to search for any city and view its *current temperature, **wind speed, and **weather condition* in real-time.



---



## 🚀 Features



✅ Search weather by city name  

✅ Uses *Open-Meteo Geocoding* and *Forecast APIs*  

✅ No API key required (completely free)  

✅ Responsive and lightweight  

✅ Error handling for invalid cities or network issues  

✅ Works offline-friendly (via browser cache)



---



## 🧠 Tech Stack



| Purpose | Technology |

|----------|-------------|

| Markup | HTML5 |

| Styling | CSS3 |

| Logic | Vanilla JavaScript (ES6) |

| API | Open-Meteo Public APIs |



---



## 🗂 Folder Structure

weather-now/
│
├── index.html        # Main HTML file
├── style.css         # Styling (UI/UX)
├── script.js         # Logic & API integration
└── README.md         # Project documentation

---

## How It Works

You enter a city name in the input field.

The app first calls the Open-Meteo Geocoding API to get the city’s latitude and longitude:

https://geocoding-api.open-meteo.com/v1/search?name={city}&count=1


Using those coordinates, it calls the Open-Meteo Forecast API:

https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true


The app then displays:

🌡 Temperature (°C)

💨 Wind speed (km/h)

☁ Weather condition (description based on weather code)

---

## 🧰 Setup Instructions
1️⃣ Clone the repository
git clone https://github.com/yourusername/weather-now.git

2️⃣ Navigate into the project folder
cd weather-now

3️⃣ Open the project

Simply open index.html in your web browser.

💡 No backend or build setup required — it’s a 100% front-end project!

🐞 Common Issues
Problem	Solution
“City not found” error	Try entering a different spelling or city name
“Failed to fetch”	Check your internet connection or the Open-Meteo API status
JS errors in console	Make sure your script file path (script.js) is correctly linked in index.html
💡 Future Improvements

🌍 Add support for multiple cities

🕐 Show 5-day forecast

📍 Use geolocation API to detect current city automatically

🎨 Add weather icons dynamically

📜 License

This project is open-source and available under the MIT License

---

👨‍💻 Author

Madduri Harika

📧 madduriharika3695@gmail.com
