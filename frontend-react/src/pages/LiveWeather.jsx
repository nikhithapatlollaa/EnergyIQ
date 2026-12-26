import { useEffect, useState } from 'react'
import {
  CloudSun,
  Thermometer,
  Droplets,
  Wind,
  MapPin,
  Clock,
  RefreshCw
} from 'lucide-react'

import api from '../services/api'

const regions = [
  'Hyderabad',
  'Delhi',
  'Mumbai',
  'Bengaluru',
  'Chennai'
]

function WeatherCard({ title, value, unit, icon: Icon, color }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">

      <div className={`w-fit p-3 rounded-xl ${color}`}>
        <Icon size={28} />
      </div>

      <p className="text-slate-500 mt-4">
        {title}
      </p>

      <h2 className="text-3xl font-bold mt-2">
        {value}
        <span className="text-lg ml-1">{unit}</span>
      </h2>

    </div>
  )
}

function LiveWeather() {

  const [region, setRegion] = useState('Hyderabad')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function fetchWeather(selectedRegion) {

    setLoading(true)
    setError('')
    setWeather(null)

    try {

      const response = await api.get('/weather', {
        params: {
          region: selectedRegion
        }
      })

      setWeather(response.data)

    } catch {
      setError('Unable to retrieve weather data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWeather(region)
  }, [region])

  return (
    <div className="space-y-6">

      <div>

        <h1 className="text-3xl font-bold text-slate-900">
          Live Weather
        </h1>

        <p className="text-slate-500 mt-1">
          Real-time environmental monitoring
        </p>

      </div>

      <div className="bg-gradient-to-r from-blue-950 to-sky-600 rounded-2xl p-7 text-white flex justify-between items-center">

        <div>

          <p className="text-sky-200 text-sm font-semibold">
            WEATHER INTELLIGENCE
          </p>

          <h2 className="text-3xl font-bold mt-3">
            Weather Meets Energy
          </h2>

          <p className="text-sky-100 mt-3">
            Monitor environmental factors that influence
            regional energy demand.
          </p>

        </div>

        <CloudSun size={85} className="text-sky-200" />

      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-end gap-4">

        <div className="flex-1">

          <label className="text-sm text-slate-600">
            Select Region
          </label>

          <select
            value={region}
            onChange={e => setRegion(e.target.value)}
            className="block w-full max-w-sm border border-slate-300 rounded-lg p-3 mt-2"
          >

            {regions.map(city => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}

          </select>

        </div>

        <button
          onClick={() => fetchWeather(region)}
          disabled={loading}
          className="flex items-center gap-2 border border-slate-200 px-4 py-3 rounded-lg disabled:opacity-50"
        >
          <RefreshCw size={18} />
          Refresh
        </button>

      </div>

      {loading ? (

        <p className="text-center text-slate-500 p-8">
          Fetching live weather data...
        </p>

      ) : error ? (

        <div className="bg-red-50 text-red-700 rounded-xl p-5">
          {error}
        </div>

      ) : weather && (

        <>

          <div className="bg-gradient-to-br from-sky-500 to-blue-800 rounded-2xl p-8 text-white">

            <div className="flex justify-between items-center">

              <div>

                <div className="flex items-center gap-2">
                  <MapPin size={20} />
                  <h2 className="text-xl font-semibold">
                    {weather.region}
                  </h2>
                </div>

                <h1 className="text-6xl font-bold mt-5">
                  {weather.temperature}°C
                </h1>

                <p className="text-xl mt-3">
                  {weather.weatherCondition}
                </p>

                <div className="flex items-center gap-2 mt-5 text-sky-100 text-sm">
                  <Clock size={16} />
                  Observation: {weather.time}
                </div>

              </div>

              <CloudSun size={110} />

            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            <WeatherCard
              title="Temperature"
              value={weather.temperature}
              unit="°C"
              icon={Thermometer}
              color="bg-orange-100 text-orange-600"
            />

            <WeatherCard
              title="Humidity"
              value={weather.humidity}
              unit="%"
              icon={Droplets}
              color="bg-blue-100 text-blue-600"
            />

            <WeatherCard
              title="Wind Speed"
              value={weather.windSpeed}
              unit="km/h"
              icon={Wind}
              color="bg-teal-100 text-teal-600"
            />

          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">

            <h2 className="text-lg font-bold mb-4">
              Weather Impact on Energy
            </h2>

            <div className="space-y-4 text-slate-600">

              <p>
                <strong>Temperature:</strong> Higher temperatures
                can increase electricity demand for cooling.
              </p>

              <p>
                <strong>Humidity:</strong> High humidity may
                increase air conditioning requirements.
              </p>

              <p>
                <strong>Wind Speed:</strong> Wind conditions
                influence potential wind energy generation.
              </p>

            </div>

          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-700">
            Weather data provided by Open-Meteo.
            Weather observations are live, while our energy
            records and ML training dataset are synthetic.
          </div>

        </>

      )}

    </div>
  )
}

export default LiveWeather