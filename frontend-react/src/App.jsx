import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import { AuthProvider } from './context/AuthContext'

import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'

import Dashboard from './pages/Dashboard'
import EnergyRecords from './pages/EnergyRecords'
import CrisisAlerts from './pages/CrisisAlerts'
import HistoricalTrends from './pages/HistoricalTrends'
import LiveWeather from './pages/LiveWeather'
import AIPrediction from './pages/AIPrediction'

import Login from './pages/Login'
import Register from './pages/Register'

function App() {

  return (

    <BrowserRouter>

      <AuthProvider>

        <Routes>

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >

            <Route index element={<Dashboard />} />

            <Route
              path="records"
              element={<EnergyRecords />}
            />

            <Route
              path="alerts"
              element={<CrisisAlerts />}
            />

            <Route
              path="trends"
              element={<HistoricalTrends />}
            />

            <Route
              path="weather"
              element={<LiveWeather />}
            />

            <Route
              path="prediction"
              element={<AIPrediction />}
            />

          </Route>

        </Routes>

      </AuthProvider>

    </BrowserRouter>
  )
}

export default App