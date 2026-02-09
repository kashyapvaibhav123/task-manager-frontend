'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import toast from 'react-hot-toast'
import Loader from '../Loader/Loader'
import { TaskStats, Weather } from '@/app/types'
import { taskApi, weatherApi } from '@/app/lib/api'
export default function Dashboard() {
  const [stats, setStats] = useState<TaskStats | null>(null)
  const [weather, setWeather] = useState<Weather | null>(null)
  const [loading, setLoading] = useState(true)
  const [weatherLoading, setWeatherLoading] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const statsData = await taskApi.getStats()
      setStats(statsData)
    } catch (error) {
      toast.error('Failed to fetch statistics')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const fetchWeather = async () => {
    try {
      setWeatherLoading(true)
      const weatherData = await weatherApi.getWeather()
      setWeather(weatherData)
      toast.success('Weather updated!')
    } catch (error) {
      toast.error('Failed to fetch weather')
      console.error(error)
    } finally {
      setWeatherLoading(false)
    }
  }

  if (loading) {
    return <Loader />
  }

  if (!stats) {
    return <div className="text-center py-12 text-gray-500">No data available</div>
  }

  const statusData = [
    { name: 'To Do', value: stats.todo, fill: '#6B7280' },
    { name: 'In Progress', value: stats.inProgress, fill: '#3B82F6' },
    { name: 'Completed', value: stats.completed, fill: '#10B981' },
  ]

  const priorityData = [
    { name: 'Low', value: stats.byPriority.low },
    { name: 'Medium', value: stats.byPriority.medium },
    { name: 'High', value: stats.byPriority.high },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="card text-center"
        >
          <div className="text-3xl font-bold text-blue-600">{stats.total}</div>
          <p className="text-gray-600">Total Tasks</p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="card text-center"
        >
          <div className="text-3xl font-bold text-green-600">{stats.completed}</div>
          <p className="text-gray-600">Completed</p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="card text-center"
        >
          <div className="text-3xl font-bold text-blue-500">{stats.inProgress}</div>
          <p className="text-gray-600">In Progress</p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="card text-center"
        >
          <div className="text-3xl font-bold text-gray-600">{stats.todo}</div>
          <p className="text-gray-600">To Do</p>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Status Distribution Chart */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="card">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Task Status Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}`} outerRadius={100} fill="#8884d8" dataKey="value">
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Priority Distribution Chart */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }} className="card">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Tasks by Priority</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={priorityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Weather Widget */}
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }} className="card">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">🌤️ Weather Information</h2>
            <p className="text-gray-600 text-sm mb-4">Current weather data for London (Open-Meteo API)</p>

            {weather ? (
              <div className="space-y-2">
                <div className="text-3xl font-bold text-blue-600">{weather.current.temperature_2m}°C</div>
                <p className="text-gray-600">Wind Speed: {weather.current.wind_speed_10m} km/h</p>
              </div>
            ) : (
              <p className="text-gray-500">Click button to fetch weather data</p>
            )}
          </div>

          <motion.button
            onClick={fetchWeather}
            disabled={weatherLoading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary disabled:opacity-50"
          >
            {weatherLoading ? 'Loading...' : 'Get Weather'}
          </motion.button>
        </div>
      </motion.div>

      {/* Completion Rate */}
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }} className="card">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Completion Rate</h2>
        <div className="w-full bg-gray-200 rounded-full h-8 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-sm"
          >
            {stats.total > 0 ? `${Math.round((stats.completed / stats.total) * 100)}%` : '0%'}
          </motion.div>
        </div>
        <p className="text-gray-600 mt-2 text-sm">
          {stats.completed} out of {stats.total} tasks completed
        </p>
      </motion.div>
    </motion.div>
  )
}