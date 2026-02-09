'use client'

import { motion } from 'framer-motion'
import TaskList from '../TaskList/TaskList'




export default function PageContent() {
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">📋 My Tasks</h1>
        <p className="text-gray-600">Manage your tasks efficiently with full CRUD operations</p>
      </motion.div>

      <TaskList />
    </div>
  )
}