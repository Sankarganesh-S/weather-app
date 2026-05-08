import { useState } from "react"

function App() {

  const [weather, setWeather] = useState(null)
  const [city, setCity] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // Weather Images

  const weatherImages = {

    Clear:
      "https://cdn-icons-png.flaticon.com/512/6974/6974833.png",

    Clouds:
      "https://cdn-icons-png.flaticon.com/512/414/414825.png",

    Rain:
      "https://cdn-icons-png.flaticon.com/512/3351/3351979.png",

    Thunderstorm:
      "https://cdn-icons-png.flaticon.com/512/1146/1146860.png",

    Snow:
      "https://cdn-icons-png.flaticon.com/512/642/642102.png",

    Mist:
      "https://cdn-icons-png.flaticon.com/512/4005/4005901.png",

    Drizzle:
      "https://cdn-icons-png.flaticon.com/512/3313/3313888.png",

    Haze:
      "https://cdn-icons-png.flaticon.com/512/1197/1197102.png",

    Fog:
      "https://cdn-icons-png.flaticon.com/512/1779/1779807.png",

    Smoke:
      "https://cdn-icons-png.flaticon.com/512/4380/4380458.png",
  }

  // Dynamic Background

  let bgColor = "from-blue-500 to-indigo-600"

  if (weather && weather.weather) {

    switch (weather.weather[0].main) {

      case "Clear":
        bgColor = "from-orange-400 to-yellow-300"
        break

      case "Clouds":
        bgColor = "from-gray-500 to-gray-700"
        break

      case "Rain":
        bgColor = "from-blue-700 to-gray-900"
        break

      case "Thunderstorm":
        bgColor = "from-gray-800 to-black"
        break

      case "Snow":
        bgColor = "from-cyan-200 to-blue-300"
        break

      case "Mist":
        bgColor = "from-slate-400 to-slate-700"
        break

      default:
        bgColor = "from-blue-500 to-indigo-600"

    }

  }

  // Fetch Weather

  const getWeather = async () => {

    if (city.trim() === "") {
      return
    }

    try {

      setLoading(true)
      setError("")

      const apiKey = import.meta.env.VITE_API_KEY

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      )

      const data = await response.json()

      if (data.cod === "404") {

        setError("City not found")
        setWeather(null)
        setLoading(false)

        return
      }
      console.log(data);
      
      setWeather(data)
      setCity("")

    }

    catch (error) {

      console.log(error)

      setError("Something went wrong")

    }

    finally {

      setLoading(false)

    }

  }

  return (

    <div className={`min-h-screen bg-gradient-to-br ${bgColor} flex items-center justify-center p-4 duration-500`}>

      <div className="w-full max-w-md bg-white/20 border border-white/30 backdrop-blur-xl rounded-3xl p-6 shadow-2xl text-white hover:scale-[1.02] duration-300">

        <h1 className="text-4xl font-bold text-center mb-6">
          Weather App
        </h1>

        {/* Search Box */}

        <div className="flex gap-3 mb-4">

          <input
            type="text"
            placeholder="Enter city..."
            className="flex-1 px-4 py-3 rounded-xl outline-none bg-white text-black"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                getWeather()
              }
            }}
          />

          <button
            onClick={getWeather}
            className="bg-white text-blue-600 px-5 rounded-xl font-semibold hover:bg-gray-300 hover:text-green-500 transition"
          >
            Search
          </button>

        </div>
        {/* Error */}
        {
          error && (

            <div className="bg-red-500/30 border border-red-300 text-center py-3 rounded-xl mb-4">
              {error}
            </div>
          )
        }

        {/* Loading */}

        { loading && (
            <div className="text-center mt-6">
              <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="mt-3">
                Loading...
              </p>

            </div>

          )
        }

        {/* Weather Info */}

        {
          weather && weather.main && weather.weather && !loading && (

            <>

              <div className="text-center">

                <img
                  src={
                    weatherImages[weather.weather[0].main] ||
                    "https://cdn-icons-png.flaticon.com/512/1779/1779940.png"
                  }
                  alt="weather"
                  className="w-32 mx-auto drop-shadow-2xl"
                />

                <h2 className="text-5xl md:text-6xl font-bold mt-2">
                  {Math.round(weather.main.temp)}°C
                </h2>

                <h3 className="text-2xl md:text-3xl mt-2 font-semibold">
                  {weather.name}, {weather.sys.country}
                </h3>

                <p className="text-xl mt-2">
                  {weather.weather[0].main}
                </p>

                <p className="mt-2 text-lg">
                  Feels Like: {Math.round(weather.main.feels_like)}°C
                </p>

              </div>

              {/* Extra Info */}

              <div className="grid grid-cols-2 gap-4 mt-8">

                <div className="bg-white/10 rounded-2xl py-4 text-center">

                  <p className="text-lg font-semibold">
                    Humidity
                  </p>

                  <p className="mt-2 text-xl">
                    {weather.main.humidity}%
                  </p>

                </div>

                <div className="bg-white/10 rounded-2xl py-4 text-center">

                  <p className="text-lg font-semibold">
                    Wind
                  </p>

                  <p className="mt-2 text-xl">
                    {weather.wind.speed} km/h
                  </p>

                </div>

                <div className="bg-white/10 rounded-2xl py-4 text-center">

                  <p className="text-lg font-semibold">
                    Pressure
                  </p>

                  <p className="mt-2 text-xl">
                    {weather.main.pressure}
                  </p>

                </div>

                <div className="bg-white/10 rounded-2xl py-4 text-center">

                  <p className="text-lg font-semibold">
                    Visibility
                  </p>

                  <p className="mt-2 text-xl">
                    {weather.visibility / 1000} km
                  </p>

                </div>

              </div>

            </>

          )
        }

      </div>

    </div>

  )
}

export default App