'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { taskApi } from '@/app/lib/api'
import { Task } from '@/app/types'
import toast from 'react-hot-toast'
import DeleteModal from '../DeleteModal/DeleteModal'
import LoadingSkeleton from '../Loader/Loader'


export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; task: Task | null; isLoading: boolean }>({
    isOpen: false,
    task: null,
    isLoading: false,
  })

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const data = await taskApi.getAll()
      setTasks(data)
    } catch (error) {
      toast.error('Failed to fetch tasks')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = (task: Task) => {
    setDeleteModal({ isOpen: true, task, isLoading: false })
  }

  const confirmDelete = async () => {
    if (!deleteModal.task) return

    setDeleteModal((prev) => ({ ...prev, isLoading: true }))

    try {
      await taskApi.delete(deleteModal.task.id)
      setTasks((prev) => prev.filter((t) => t.id !== deleteModal.task?.id))
      toast.success('Task deleted successfully')
      setDeleteModal({ isOpen: false, task: null, isLoading: false })
    } catch (error) {
      toast.error('Failed to delete task')
      console.error(error)
    } finally {
      setDeleteModal((prev) => ({ ...prev, isLoading: false }))
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'in-progress':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 font-bold'
      case 'medium':
        return 'text-orange-600 font-semibold'
      default:
        return 'text-green-600'
    }
  }

  if (loading) {
    return <LoadingSkeleton />
  }

  if (tasks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12 card"
      >
        <p className="text-gray-500 text-lg mb-4">No tasks yet. Create one to get started!</p>
        <Link href="/create" className="btn-primary inline-block">
          Create First Task
        </Link>
      </motion.div>
    )
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.1 }}
        className="space-y-4"
      >
        {tasks.map((task, index) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.02 }}
            className="card flex items-start justify-between gap-4"
          >
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-800 mb-1">{task.title}</h3>
              {task.description && (
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{task.description}</p>
              )}

              <div className="flex gap-3 items-center flex-wrap">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(task.status)}`}>
                  {task.status === 'in-progress' ? 'In Progress' : task.status === 'completed' ? 'Completed' : 'To Do'}
                </span>

                <span className={`text-sm font-semibold ${getPriorityColor(task.priority)}`}>
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
                </span>

                <span className="text-xs text-gray-500">
                  {new Date(task.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href={`/edit/${task.id}`}
                  className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium"
                >
                  Edit
                </Link>
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleDelete(task)}
                className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium"
              >
                Delete
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <DeleteModal
        isOpen={deleteModal.isOpen}
        title={deleteModal.task?.title || ''}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteModal({ isOpen: false, task: null, isLoading: false })}
        isLoading={deleteModal.isLoading}
      />
    </>
  )
}