import { useEffect, useState } from 'react'
import {
  Zap,
  Activity,
  TrendingDown,
  Leaf,
  TriangleAlert,
  MapPin,
  RefreshCw
} from 'lucide-react'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

import api from '../services/api'

function StatCard({ title, value, unit, icon: Icon, color }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
      <div className="flex justify-between items-start">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={22} />
        </div>
      </div>

      <h2 className="text-3xl font-bold text-slate-900 mt-4">
        {value}
      </h2>

      <p className="text-xs text-slate-500 mt-2">
        {unit}
      </p>
    </div>
  )
}

function Dashboard() {

  const [summary, setSummary] = useState(null)
  const [analytics, setAnalytics] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function fetchDashboard() {
    setLoading(true)
    setError('')

    try {
      const [summaryResponse, analyticsResponse] =
        await Promise.all([
          api.get('/dashboard/summary'),
          api.get('/analytics/latest')
        ])

      setSummary(summaryResponse.data)
      setAnalytics(analyticsResponse.data)

    } catch (err) {
      setError(
        err.response?.status === 401
          ? 'Authentication required. Please log in again.'
          : 'Unable to load dashboard data. Check backend connection.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboard()
  }, [])

  if (loading) {
    return (
      <div className="p-10 text-center text-slate-500">
        Loading energy analytics...
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <p className="text-red-700">{error}</p>

        <button
          onClick={fetchDashboard}
          className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          Retry
        </button>
      </div>
    )
  }

  const riskData = [
    {
      name: 'Normal',
      value: summary.normalRegions,
      color: '#10b981'
    },
    {
      name: 'Low',
      value: summary.lowRiskRegions,
      color: '#3b82f6'
    },
    {
      name: 'Medium',
      value: summary.mediumRiskRegions,
      color: '#eab308'
    },
    {
      name: 'High',
      value: summary.highRiskRegions,
      color: '#f97316'
    },
    {
      name: 'Critical',
      value: summary.criticalRiskRegions,
      color: '#ef4444'
    }
  ].filter(item => item.value > 0)

  const format = value =>
    Number(value).toLocaleString('en-IN')

  const riskColors = {
    CRITICAL: 'bg-red-100 text-red-700',
    HIGH: 'bg-orange-100 text-orange-700',
    MEDIUM: 'bg-yellow-100 text-yellow-700',
    LOW: 'bg-blue-100 text-blue-700',
    NORMAL: 'bg-green-100 text-green-700'
  }

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Energy Overview
          </h1>

          <p className="text-slate-500 mt-1">
            Regional energy monitoring and intelligence
          </p>
        </div>

        <button
          onClick={fetchDashboard}
          className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-50"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      <div className="bg-gradient-to-r from-slate-950 to-emerald-900 rounded-2xl p-7 text-white flex justify-between items-center">

        <div>
          <p className="text-emerald-400 text-sm font-semibold">
            INTELLIGENT ENERGY MANAGEMENT
          </p>

          <h2 className="text-3xl font-bold mt-3">
            Powering a Sustainable Future
          </h2>

          <p className="text-slate-300 mt-3">
            Monitor regional energy demand and identify
            potential energy shortages.
          </p>
        </div>

        <Zap size={80} className="text-emerald-400" />
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
        Demonstration dashboard — energy records are synthetic.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

        <StatCard
          title="Total Production"
          value={format(summary.totalProduction)}
          unit="MWh · Latest regional records"
          icon={Zap}
          color="bg-emerald-100 text-emerald-600"
        />

        <StatCard
          title="Total Consumption"
          value={format(summary.totalConsumption)}
          unit="MWh · Latest regional records"
          icon={Activity}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Net Energy Deficit"
          value={format(summary.netEnergyDeficit)}
          unit="MWh · Net supply shortage"
          icon={TrendingDown}
          color="bg-red-100 text-red-600"
        />

        <StatCard
          title="Renewable Energy Share"
          value={`${summary.renewablePercentage}%`}
          unit="Percentage of total production"
          icon={Leaf}
          color="bg-green-100 text-green-600"
        />

        <StatCard
          title="Regions Monitored"
          value={summary.totalRegions}
          unit="Regions in the database"
          icon={MapPin}
          color="bg-purple-100 text-purple-600"
        />

        <StatCard
          title="Regions at Risk"
          value={summary.regionsAtRisk}
          unit="Regions with energy deficit"
          icon={TriangleAlert}
          color="bg-orange-100 text-orange-600"
        />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        <div className="xl:col-span-2 bg-white rounded-xl border border-slate-200 p-6 min-w-0">

          <h3 className="text-lg font-bold mb-1">
            Regional Energy Analysis
          </h3>

          <p className="text-sm text-slate-500 mb-6">
            Production vs consumption by region
          </p>

          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={analytics}>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis dataKey="region" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Legend />

              <Bar
                dataKey="energyProduction"
                name="Production (MWh)"
                fill="#10b981"
                radius={[5, 5, 0, 0]}
              />

              <Bar
                dataKey="energyConsumption"
                name="Consumption (MWh)"
                fill="#3b82f6"
                radius={[5, 5, 0, 0]}
              />

            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 min-w-0">

          <h3 className="text-lg font-bold">
            Risk Distribution
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            Regional crisis risk levels
          </p>

          <ResponsiveContainer width="100%" height={260}>
            <PieChart>

              <Pie
                data={riskData}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={4}
              >
                {riskData.map(item => (
                  <Cell
                    key={item.name}
                    fill={item.color}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />

            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">

        <h3 className="text-lg font-bold mb-5">
          Regional Energy Status
        </h3>

        <div className="overflow-x-auto">

          <table className="w-full text-sm text-left">

            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="p-4">Region</th>
                <th className="p-4">Production</th>
                <th className="p-4">Consumption</th>
                <th className="p-4">Deficit</th>
                <th className="p-4">Risk Level</th>
              </tr>
            </thead>

            <tbody>
              {analytics.map(item => (

                <tr
                  key={item.id}
                  className="border-b border-slate-100"
                >
                  <td className="p-4 font-semibold">
                    {item.region}
                  </td>

                  <td className="p-4">
                    {item.energyProduction}
                  </td>

                  <td className="p-4">
                    {item.energyConsumption}
                  </td>

                  <td className="p-4">
                    {item.energyDeficit}
                  </td>

                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${riskColors[item.riskLevel] || 'bg-slate-100'}`}>
                      {item.riskLevel}
                    </span>
                  </td>
                </tr>

              ))}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  )
}

export default Dashboard