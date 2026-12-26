import { useEffect, useState } from 'react'
import {
  TriangleAlert,
  MapPin,
  Zap,
  TrendingDown,
  ShieldCheck,
  RefreshCw,
  Lightbulb
} from 'lucide-react'

import api from '../services/api'

function CrisisAlerts() {

  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function fetchAlerts() {

    setLoading(true)
    setError('')

    try {
      const response = await api.get('/analytics/alerts')
      setAlerts(response.data)
    } catch {
      setError('Unable to load crisis alerts.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAlerts()
  }, [])

  const criticalCount = alerts.filter(
    item => item.riskLevel === 'CRITICAL'
  ).length

  const highCount = alerts.filter(
    item => item.riskLevel === 'HIGH'
  ).length

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Crisis Alerts
          </h1>

          <p className="text-slate-500 mt-1">
            Identify energy shortages and high-risk regions
          </p>
        </div>

        <button
          onClick={fetchAlerts}
          className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg"
        >
          <RefreshCw size={18} />
          Refresh
        </button>

      </div>

      <div className="bg-gradient-to-r from-red-950 to-orange-800 text-white rounded-2xl p-7 flex justify-between items-center">

        <div>
          <p className="text-orange-300 text-sm font-semibold">
            ENERGY CRISIS MONITORING
          </p>

          <h2 className="text-3xl font-bold mt-3">
            Regional Risk Intelligence
          </h2>

          <p className="text-orange-100 mt-3">
            Detect significant energy deficits and explore
            recommended mitigation strategies.
          </p>
        </div>

        <TriangleAlert
          size={75}
          className="text-orange-300"
        />

      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
        Demonstration alerts calculated using synthetic
        energy records.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

        <div className="bg-white border border-slate-200 rounded-xl p-6">

          <p className="text-slate-500">
            Total Active Alerts
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {alerts.length}
          </h2>

        </div>

        <div className="bg-red-50 border border-red-200 rounded-xl p-6">

          <p className="text-red-600">
            Critical Risk Regions
          </p>

          <h2 className="text-4xl font-bold text-red-700 mt-3">
            {criticalCount}
          </h2>

        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">

          <p className="text-orange-600">
            High Risk Regions
          </p>

          <h2 className="text-4xl font-bold text-orange-700 mt-3">
            {highCount}
          </h2>

        </div>

      </div>

      {loading ? (

        <p className="text-center p-8 text-slate-500">
          Loading crisis alerts...
        </p>

      ) : error ? (

        <div className="bg-red-50 text-red-700 p-5 rounded-xl">
          {error}
        </div>

      ) : alerts.length === 0 ? (

        <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">

          <ShieldCheck
            size={50}
            className="mx-auto text-green-600"
          />

          <h2 className="font-bold text-green-800 mt-4">
            No High-Risk Alerts
          </h2>

          <p className="text-green-700 mt-2">
            No regions currently meet the high or critical
            risk thresholds.
          </p>

        </div>

      ) : (

        <div className="space-y-5">

          {alerts.map(alert => (

            <div
              key={alert.id}
              className={`bg-white rounded-xl border-l-4 shadow-sm p-6 ${
                alert.riskLevel === 'CRITICAL'
                  ? 'border-red-600'
                  : 'border-orange-500'
              }`}
            >

              <div className="flex justify-between items-center">

                <div className="flex items-center gap-3">

                  <MapPin className="text-slate-500" />

                  <h2 className="text-xl font-bold">
                    {alert.region}
                  </h2>

                </div>

                <span className={`px-4 py-2 rounded-full text-xs font-bold ${
                  alert.riskLevel === 'CRITICAL'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-orange-100 text-orange-700'
                }`}>
                  {alert.riskLevel} RISK
                </span>

              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">

                <div className="bg-slate-50 p-4 rounded-lg">

                  <p className="text-sm text-slate-500">
                    Production
                  </p>

                  <h3 className="font-bold text-xl mt-2">
                    {alert.energyProduction} MWh
                  </h3>

                </div>

                <div className="bg-slate-50 p-4 rounded-lg">

                  <p className="text-sm text-slate-500">
                    Consumption
                  </p>

                  <h3 className="font-bold text-xl mt-2">
                    {alert.energyConsumption} MWh
                  </h3>

                </div>

                <div className="bg-red-50 p-4 rounded-lg">

                  <p className="text-sm text-red-600">
                    Energy Deficit
                  </p>

                  <h3 className="font-bold text-xl text-red-700 mt-2">
                    {alert.energyDeficit} MWh
                  </h3>

                </div>

                <div className="bg-orange-50 p-4 rounded-lg">

                  <p className="text-sm text-orange-600">
                    Deficit Percentage
                  </p>

                  <h3 className="font-bold text-xl text-orange-700 mt-2">
                    {alert.deficitPercentage}%
                  </h3>

                </div>

              </div>

              <div className="mt-5">

                <div className="flex justify-between text-sm mb-2">

                  <span className="flex items-center gap-2">
                    <TrendingDown size={16} />
                    Energy Shortage
                  </span>

                  <span className="font-semibold">
                    {alert.deficitPercentage}%
                  </span>

                </div>

                <div className="bg-slate-100 rounded-full h-3 overflow-hidden">

                  <div
                    className={`h-3 rounded-full ${
                      alert.riskLevel === 'CRITICAL'
                        ? 'bg-red-600'
                        : 'bg-orange-500'
                    }`}
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, alert.deficitPercentage)
                      )}%`
                    }}
                  />

                </div>

              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 mt-6">

                <div className="flex items-center gap-2 text-blue-800 font-bold">

                  <Lightbulb size={20} />

                  Recommended Action

                </div>

                <p className="text-blue-700 mt-3">
                  {alert.recommendation}
                </p>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  )
}

export default CrisisAlerts