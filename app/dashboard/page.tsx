import Dashboard from '@/app/Comptoents/Dashboard/Dashboard'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dashboard - Task Management App',
  description: 'View task statistics and analytics',
}

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-8xl font-bold text-gray-800 mb-2">📊 Dashboard</h1>
        <p className="text-gray-600">View your task statistics and progress</p>
      </div>

      <Dashboard />
    </div>
  )
}

