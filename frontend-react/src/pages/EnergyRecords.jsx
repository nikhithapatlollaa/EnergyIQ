import { useEffect, useState } from 'react'
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Database,
  RefreshCw
} from 'lucide-react'

import api from '../services/api'

const emptyForm = {
  region: '',
  energyProduction: '',
  energyConsumption: '',
  renewableEnergy: '',
  recordDate: ''
}

const inputStyle =
  'w-full border border-slate-300 rounded-lg px-4 py-2 outline-none focus:border-emerald-500'

function EnergyRecords() {

  const [records, setRecords] = useState([])
  const [search, setSearch] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [form, setForm] = useState({ ...emptyForm })
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')
  const [message, setMessage] = useState('')

  async function fetchRecords() {
    setLoading(true)
    setError('')

    try {
      const response = await api.get('/energy')
      setRecords(response.data)
    } catch {
      setError('Unable to load energy records.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRecords()
  }, [])

  function openAddForm() {
    setForm({ ...emptyForm })
    setEditingId(null)
    setFormError('')
    setShowForm(true)
  }

  function openEditForm(record) {
    setForm({
      region: record.region,
      energyProduction: record.energyProduction,
      energyConsumption: record.energyConsumption,
      renewableEnergy: record.renewableEnergy,
      recordDate: record.recordDate
    })

    setEditingId(record.id)
    setFormError('')
    setShowForm(true)
  }

  function handleChange(event) {
    const { name, value } = event.target

    setForm(previous => ({
      ...previous,
      [name]: value
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')
    setMessage('')

    const payload = {
      region: form.region.trim(),
      energyProduction: Number(form.energyProduction),
      energyConsumption: Number(form.energyConsumption),
      renewableEnergy: Number(form.renewableEnergy),
      recordDate: form.recordDate
    }

    if (!payload.region) {
      setFormError('Region is required.')
      return
    }

    if (
      payload.renewableEnergy >
      payload.energyProduction
    ) {
      setFormError(
        'Renewable energy cannot exceed total production.'
      )
      return
    }

    setSaving(true)

    try {
      if (editingId !== null) {
        await api.put(`/energy/${editingId}`, payload)
        setMessage('Energy record updated successfully.')
      } else {
        await api.post('/energy', payload)
        setMessage('Energy record added successfully.')
      }

      setShowForm(false)
      setForm({ ...emptyForm })
      setEditingId(null)

      await fetchRecords()

    } catch (err) {
      const data = err.response?.data

      setFormError(
        typeof data === 'object' && data !== null
          ? Object.values(data).join(', ')
          : 'Unable to save energy record.'
      )
    } finally {
      setSaving(false)
    }
  }

  async function deleteRecord(id) {

    const confirmed = window.confirm(
      'Are you sure you want to delete this energy record?'
    )

    if (!confirmed) return

    setMessage('')
    setError('')

    try {
      await api.delete(`/energy/${id}`)
      setMessage('Energy record deleted successfully.')
      await fetchRecords()
    } catch {
      setError('Unable to delete energy record.')
    }
  }

  const filteredRecords = records
    .filter(record => {
      const matchesRegion = record.region
        .toLowerCase()
        .includes(search.trim().toLowerCase())

      const matchesStart =
        !startDate || record.recordDate >= startDate

      const matchesEnd =
        !endDate || record.recordDate <= endDate

      return matchesRegion && matchesStart && matchesEnd
    })
    .sort((a, b) =>
      b.recordDate.localeCompare(a.recordDate)
    )

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Energy Records
          </h1>

          <p className="text-slate-500 mt-1">
            Manage regional energy production and consumption
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-lg"
        >
          <Plus size={20} />
          Add Record
        </button>

      </div>

      {message && (
        <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-lg">
          {message}
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
          {error}
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl p-6">

        <div className="flex items-center gap-3 mb-5">

          <div className="bg-emerald-100 text-emerald-700 p-3 rounded-xl">
            <Database size={24} />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Total Energy Records
            </p>

            <h2 className="text-2xl font-bold">
              {records.length}
            </h2>
          </div>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">

          <div>
            <label className="text-sm text-slate-600">
              Search Region
            </label>

            <div className="relative mt-1">

              <Search
                size={18}
                className="absolute left-3 top-3 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search region..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className={`${inputStyle} pl-10`}
              />

            </div>
          </div>

          <div>
            <label className="text-sm text-slate-600">
              Start Date
            </label>

            <input
              type="date"
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
              className={`${inputStyle} mt-1`}
            />
          </div>

          <div>
            <label className="text-sm text-slate-600">
              End Date
            </label>

            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={e => setEndDate(e.target.value)}
              className={`${inputStyle} mt-1`}
            />
          </div>

          <div className="flex items-end gap-2">

            <button
              onClick={() => {
                setSearch('')
                setStartDate('')
                setEndDate('')
              }}
              className="border border-slate-300 px-4 py-2 rounded-lg"
            >
              Clear
            </button>

            <button
              onClick={fetchRecords}
              title="Refresh records"
              className="border border-slate-300 p-3 rounded-lg"
            >
              <RefreshCw size={18} />
            </button>

          </div>

        </div>

        {startDate && endDate && startDate > endDate && (
          <p className="text-red-600 text-sm mt-3">
            End date must not be before start date.
          </p>
        )}

      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">

        <div className="p-5 border-b border-slate-200">

          <h2 className="text-lg font-bold">
            Regional Energy Data
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Showing {filteredRecords.length} of {records.length} records
          </p>

        </div>

        {loading ? (

          <p className="p-8 text-center text-slate-500">
            Loading records...
          </p>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-sm text-left">

              <thead className="bg-slate-50 text-slate-600">

                <tr>
                  <th className="p-4">Region</th>
                  <th className="p-4">Production (MWh)</th>
                  <th className="p-4">Consumption (MWh)</th>
                  <th className="p-4">Renewable (MWh)</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Actions</th>
                </tr>

              </thead>

              <tbody>

                {filteredRecords.map(record => (

                  <tr
                    key={record.id}
                    className="border-b border-slate-100 hover:bg-slate-50"
                  >

                    <td className="p-4 font-semibold">
                      {record.region}
                    </td>

                    <td className="p-4">
                      {record.energyProduction}
                    </td>

                    <td className="p-4">
                      {record.energyConsumption}
                    </td>

                    <td className="p-4 text-emerald-700">
                      {record.renewableEnergy}
                    </td>

                    <td className="p-4">
                      {record.recordDate}
                    </td>

                    <td className="p-4">

                      <div className="flex gap-2">

                        <button
                          onClick={() => openEditForm(record)}
                          title="Edit record"
                          className="bg-blue-50 text-blue-600 p-2 rounded-lg hover:bg-blue-100"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => deleteRecord(record.id)}
                          title="Delete record"
                          className="bg-red-50 text-red-600 p-2 rounded-lg hover:bg-red-100"
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

                {filteredRecords.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="p-8 text-center text-slate-500"
                    >
                      No matching energy records found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        )}

      </div>

      {showForm && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

          <div className="bg-white rounded-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto shadow-xl">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-xl font-bold">
                {editingId !== null
                  ? 'Edit Energy Record'
                  : 'Add Energy Record'}
              </h2>

              <button
                onClick={() => setShowForm(false)}
                disabled={saving}
                className="text-slate-500"
              >
                <X size={24} />
              </button>

            </div>

            {formError && (
              <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-4 text-sm">
                {formError}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              <div>
                <label className="text-sm font-medium">
                  Region
                </label>

                <input
                  name="region"
                  value={form.region}
                  onChange={handleChange}
                  placeholder="Enter region"
                  required
                  className={`${inputStyle} mt-1`}
                />
              </div>

              {[
                {
                  name: 'energyProduction',
                  label: 'Energy Production (MWh)'
                },
                {
                  name: 'energyConsumption',
                  label: 'Energy Consumption (MWh)'
                },
                {
                  name: 'renewableEnergy',
                  label: 'Renewable Energy (MWh)'
                }
              ].map(field => (

                <div key={field.name}>

                  <label className="text-sm font-medium">
                    {field.label}
                  </label>

                  <input
                    type="number"
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                    className={`${inputStyle} mt-1`}
                  />

                </div>

              ))}

              <div>
                <label className="text-sm font-medium">
                  Record Date
                </label>

                <input
                  type="date"
                  name="recordDate"
                  value={form.recordDate}
                  onChange={handleChange}
                  required
                  className={`${inputStyle} mt-1`}
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">

                <button
                  type="button"
                  disabled={saving}
                  onClick={() => setShowForm(false)}
                  className="border border-slate-300 px-5 py-2 rounded-lg"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="bg-emerald-600 text-white px-5 py-2 rounded-lg hover:bg-emerald-700 disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Record'}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  )
}

export default EnergyRecords