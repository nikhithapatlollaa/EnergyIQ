import { useEffect, useState } from 'react'
import {
  TrendingUp,
  RefreshCw,
  Zap,
  Activity,
  Leaf
} from 'lucide-react'

import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

import api from '../services/api'

function HistoricalTrends() {

  const [region, setRegion] = useState('Hyderabad')
  const [regions, setRegions] = useState([])
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {

    async function fetchRegions() {
      try {
        const response = await api.get('/energy')

        const uniqueRegions = [
          ...new Set(
            response.data.map(item => item.region)
          )
        ].sort()

        setRegions(uniqueRegions)

      } catch {
        setRegions([
          'Hyderabad',
          'Delhi',
          'Mumbai',
          'Bengaluru',
          'Chennai'
        ])
      }
    }

    fetchRegions()

  }, [])

  async function fetchHistory(selectedRegion) {

    setLoading(true)
    setError('')

    try {

      const response = await api.get('/energy/history', {
        params: {
          region: selectedRegion
        }
      })

      const processedData = response.data
        .map(item => ({
          ...item,
          energyDeficit: Math.max(
            0,
            item.energyConsumption -
            item.energyProduction
          )
        }))
        .sort((a, b) =>
          a.recordDate.localeCompare(b.recordDate)
        )

      setRecords(processedData)

    } catch {
      setError('Unable to load historical energy data.')
      setRecords([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchHistory(region)
  }, [region])

  const latest = records.length > 0
    ? records[records.length - 1]
    : null

  const averageConsumption = records.length
    ? (
        records.reduce(
          (sum, item) => sum + item.energyConsumption,
          0
        ) / records.length
      ).toFixed(2)
    : 0

  return (
    <div className="space-y-6">

      <div>

        <h1 className="text-3xl font-bold text-slate-900">
          Historical Trends
        </h1>

        <p className="text-slate-500 mt-1">
          Analyze regional energy patterns over time
        </p>

      </div>

      <div className="bg-gradient-to-r from-slate-950 to-blue-900 text-white rounded-2xl p-7 flex justify-between items-center">

        <div>

          <p className="text-blue-300 text-sm font-semibold">
            HISTORICAL ENERGY INTELLIGENCE
          </p>

          <h2 className="text-3xl font-bold mt-3">
            Understand Energy Patterns
          </h2>

          <p className="text-slate-300 mt-3">
            Explore production, consumption and renewable
            energy trends across regions.
          </p>

        </div>

        <TrendingUp
          size={75}
          className="text-blue-300"
        />

      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
        Historical trends are based on synthetic
        demonstration data.
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4">

        <div className="flex-1">

          <label className="text-sm text-slate-500">
            Select Region
          </label>

          <select
            value={region}
            onChange={e => setRegion(e.target.value)}
            className="block w-full max-w-sm border border-slate-300 rounded-lg p-3 mt-2"
          >

            {[...new Set([region, ...regions])].map(city => (

              <option key={city} value={city}>
                {city}
              </option>

            ))}

          </select>

        </div>

        <button
          onClick={() => fetchHistory(region)}
          className="flex items-center gap-2 border border-slate-200 rounded-lg px-4 py-3"
        >
          <RefreshCw size={18} />
          Refresh
        </button>

      </div>

      {loading ? (

        <p className="text-center p-8 text-slate-500">
          Loading historical trends...
        </p>

      ) : error ? (

        <div className="bg-red-50 text-red-700 p-5 rounded-xl">
          {error}
        </div>

      ) : records.length === 0 ? (

        <div className="bg-white rounded-xl p-8 text-center text-slate-500">
          No historical records available.
        </div>

      ) : (

        <>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            <div className="bg-white border border-slate-200 rounded-xl p-6">

              <Zap className="text-emerald-600" />

              <p className="text-slate-500 mt-3">
                Latest Production
              </p>

              <h2 className="text-2xl font-bold mt-2">
                {latest.energyProduction} MWh
              </h2>

            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">

              <Activity className="text-blue-600" />

              <p className="text-slate-500 mt-3">
                Average Consumption
              </p>

              <h2 className="text-2xl font-bold mt-2">
                {averageConsumption} MWh
              </h2>

            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">

              <Leaf className="text-green-600" />

              <p className="text-slate-500 mt-3">
                Latest Renewable Energy
              </p>

              <h2 className="text-2xl font-bold mt-2">
                {latest.renewableEnergy} MWh
              </h2>

            </div>

          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">

            <h2 className="text-lg font-bold">
              Production vs Consumption
            </h2>

            <p className="text-slate-500 text-sm mt-1 mb-6">
              Historical energy supply and demand in {region}
            </p>

            <ResponsiveContainer width="100%" height={350}>

              <LineChart data={records}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="recordDate" fontSize={12} />

                <YAxis fontSize={12} />

                <Tooltip />

                <Legend />

                <Line
                  type="monotone"
                  dataKey="energyProduction"
                  name="Production (MWh)"
                  stroke="#10b981"
                  strokeWidth={3}
                />

                <Line
                  type="monotone"
                  dataKey="energyConsumption"
                  name="Consumption (MWh)"
                  stroke="#3b82f6"
                  strokeWidth={3}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

            <div className="bg-white border border-slate-200 rounded-xl p-6 min-w-0">

              <h2 className="text-lg font-bold mb-5">
                Renewable Energy Growth
              </h2>

              <ResponsiveContainer width="100%" height={280}>

                <AreaChart data={records}>

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="recordDate" fontSize={10} />

                  <YAxis fontSize={12} />

                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="renewableEnergy"
                    name="Renewable Energy (MWh)"
                    stroke="#059669"
                    fill="#a7f3d0"
                    strokeWidth={2}
                  />

                </AreaChart>

              </ResponsiveContainer>

            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 min-w-0">

              <h2 className="text-lg font-bold mb-5">
                Energy Deficit Trend
              </h2>

              <ResponsiveContainer width="100%" height={280}>

                <AreaChart data={records}>

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="recordDate" fontSize={10} />

                  <YAxis fontSize={12} />

                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="energyDeficit"
                    name="Energy Deficit (MWh)"
                    stroke="#dc2626"
                    fill="#fecaca"
                    strokeWidth={2}
                  />

                </AreaChart>

              </ResponsiveContainer>

            </div>

          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">

            <h2 className="text-lg font-bold mb-5">
              Historical Records — {region}
            </h2>

            <div className="overflow-x-auto">

              <table className="w-full text-sm text-left">

                <thead className="bg-slate-50 text-slate-600">

                  <tr>
                    <th className="p-4">Date</th>
                    <th className="p-4">Production</th>
                    <th className="p-4">Consumption</th>
                    <th className="p-4">Renewable</th>
                    <th className="p-4">Deficit</th>
                  </tr>

                </thead>

                <tbody>

                  {records.map(item => (

                    <tr
                      key={item.id}
                      className="border-b border-slate-100"
                    >

                      <td className="p-4">
                        {item.recordDate}
                      </td>

                      <td className="p-4">
                        {item.energyProduction}
                      </td>

                      <td className="p-4">
                        {item.energyConsumption}
                      </td>

                      <td className="p-4 text-green-700">
                        {item.renewableEnergy}
                      </td>

                      <td className="p-4 text-red-600">
                        {item.energyDeficit}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </>

      )}

    </div>
  )
}

export default HistoricalTrends