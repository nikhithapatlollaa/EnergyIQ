import { useState } from 'react'
import {
  BrainCircuit,
  Zap,
  Thermometer,
  Droplets,
  Wind,
  CalendarDays,
  MapPin,
  Cpu,
  ArrowRight,
  Database,
  CloudSun,
  Server
} from 'lucide-react'

import api from '../services/api'

const regions = [
  'Hyderabad',
  'Delhi',
  'Mumbai',
  'Bengaluru',
  'Chennai'
]

function MetricCard({ title, value, unit, icon: Icon, color }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">

      <div className={`w-fit p-3 rounded-xl ${color}`}>
        <Icon size={25} />
      </div>

      <p className="text-slate-500 mt-4">
        {title}
      </p>

      <h2 className="text-2xl font-bold mt-2">
        {value} {unit}
      </h2>

    </div>
  )
}

function AIPrediction() {

  const [region, setRegion] = useState('Hyderabad')
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function generatePrediction() {

    setLoading(true)
    setError('')
    setPrediction(null)

    try {

      const response = await api.get('/prediction', {
        params: {
          region: region
        }
      })

      setPrediction(response.data)

    } catch (err) {

      if (err.response?.status === 401) {
        setError('Authentication expired. Please log in again.')
      } else {
        setError(
          'Unable to generate prediction. Check the backend and ML service.'
        )
      }

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">

      <div>

        <h1 className="text-3xl font-bold text-slate-900">
          AI Energy Prediction
        </h1>

        <p className="text-slate-500 mt-1">
          Machine learning powered energy demand estimation
        </p>

      </div>

      <div className="bg-gradient-to-r from-slate-950 to-violet-900 rounded-2xl p-7 text-white flex justify-between items-center">

        <div>

          <p className="text-violet-300 text-sm font-semibold">
            ARTIFICIAL INTELLIGENCE
          </p>

          <h2 className="text-3xl font-bold mt-3">
            Predict Energy Demand
          </h2>

          <p className="text-slate-300 mt-3">
            Estimate regional energy demand using machine
            learning and current weather conditions.
          </p>

        </div>

        <BrainCircuit
          size={85}
          className="text-violet-300"
        />

      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6">

        <h2 className="text-lg font-bold mb-5">
          Generate Energy Prediction
        </h2>

        <div className="flex flex-wrap items-end gap-4">

          <div className="flex-1 min-w-48">

            <label className="text-sm text-slate-600">
              Select Region
            </label>

            <select
              value={region}
              disabled={loading}
              onChange={e => {
                setRegion(e.target.value)
                setPrediction(null)
                setError('')
              }}
              className="block w-full border border-slate-300 rounded-lg p-3 mt-2"
            >

              {regions.map(city => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}

            </select>

          </div>

          <button
            onClick={generatePrediction}
            disabled={loading}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-lg disabled:opacity-50"
          >

            <BrainCircuit size={20} />

            {loading
              ? 'Generating...'
              : 'Generate Prediction'}

          </button>

        </div>

      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800">

        This is a demonstration ML model trained on synthetic
        energy data. Predictions are illustrative estimates,
        not validated real-world electricity forecasts.

      </div>

      {error && (

        <div className="bg-red-50 border border-red-200 text-red-700 p-5 rounded-xl">
          {error}
        </div>

      )}

      {loading && (

        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">

          <BrainCircuit
            size={45}
            className="mx-auto text-violet-600 animate-pulse"
          />

          <h2 className="font-bold mt-4">
            Analyzing Energy Demand
          </h2>

          <p className="text-slate-500 mt-2">
            Fetching weather data and running the ML model...
          </p>

        </div>

      )}

      {prediction && (

        <>

          <div className="bg-gradient-to-br from-violet-700 to-indigo-950 rounded-2xl p-8 text-white">

            <div className="flex justify-between items-center">

              <div>

                <div className="flex items-center gap-2">

                  <MapPin size={20} />

                  <h2 className="text-xl font-semibold">
                    {prediction.region}
                  </h2>

                </div>

                <p className="text-violet-200 mt-5">
                  Predicted Energy Demand
                </p>

                <h1 className="text-5xl font-bold mt-3">

                  {Number(
                    prediction.predictedDemand
                  ).toFixed(2)}

                  <span className="text-2xl ml-2">
                    {prediction.unit}
                  </span>

                </h1>

                <div className="flex items-center gap-2 mt-5 text-violet-200">

                  <CalendarDays size={18} />

                  {prediction.predictionDate}

                </div>

              </div>

              <Zap size={90} className="text-violet-300" />

            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            <MetricCard
              title="Temperature"
              value={prediction.temperature}
              unit="°C"
              icon={Thermometer}
              color="bg-orange-100 text-orange-600"
            />

            <MetricCard
              title="Humidity"
              value={prediction.humidity}
              unit="%"
              icon={Droplets}
              color="bg-blue-100 text-blue-600"
            />

            <MetricCard
              title="Wind Speed"
              value={prediction.windSpeed}
              unit="km/h"
              icon={Wind}
              color="bg-teal-100 text-teal-600"
            />

          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">

            <div className="flex items-center gap-3">

              <div className="bg-violet-100 text-violet-600 p-3 rounded-xl">
                <Cpu size={25} />
              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Machine Learning Model
                </p>

                <h2 className="text-xl font-bold">
                  {prediction.model}
                </h2>

              </div>

            </div>

            <p className="text-slate-600 mt-5">
              Random Forest Regression combines predictions
              from multiple decision trees to estimate
              continuous energy demand values.
            </p>

          </div>

        </>

      )}

      <div className="bg-white border border-slate-200 rounded-xl p-6">

        <h2 className="text-lg font-bold">
          How the Prediction Works
        </h2>

        <p className="text-sm text-slate-500 mt-2 mb-6">
          End-to-end machine learning integration
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

          {[
            {
              title: 'Region Selection',
              description: 'User selects a region',
              icon: MapPin
            },
            {
              title: 'Weather API',
              description: 'Fetch environmental data',
              icon: CloudSun
            },
            {
              title: 'Spring Boot',
              description: 'Coordinate prediction request',
              icon: Server
            },
            {
              title: 'FastAPI ML',
              description: 'Run Random Forest model',
              icon: BrainCircuit
            }
          ].map((item, index) => (

            <div
              key={item.title}
              className="relative bg-slate-50 rounded-xl p-5 text-center"
            >

              <item.icon
                size={30}
                className="mx-auto text-violet-600"
              />

              <h3 className="font-bold mt-3">
                {item.title}
              </h3>

              <p className="text-xs text-slate-500 mt-2">
                {item.description}
              </p>

              {index < 3 && (
                <ArrowRight
                  size={18}
                  className="hidden md:block absolute -right-4 top-1/2 text-slate-400"
                />
              )}

            </div>

          ))}

        </div>

        <div className="flex items-center gap-2 text-sm text-slate-500 mt-6">

          <Database size={17} />

          Training dataset: Synthetic energy demand records

        </div>

      </div>

    </div>
  )
}

export default AIPrediction