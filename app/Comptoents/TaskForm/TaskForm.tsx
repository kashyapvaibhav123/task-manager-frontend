'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

import { Task } from '@/app/types'
import { taskApi } from '@/app/lib/api' // ✅ import the API helper

interface TaskFormProps {
  task?: Task
  isEdit?: boolean
}

export default function TaskForm({ task, isEdit = false }: TaskFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: task?.title || '',
    description: task?.description || '',
    status: task?.status || 'todo',
    priority: task?.priority || 'medium',
  })

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
      })
    }
  }, [task])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.title.trim()) {
      toast.error('Title is required')
      return
    }

    setLoading(true)

    try {
      if (isEdit && task) {
        // ✅ Call API to update task
        await taskApi.update(task.id, formData)
        toast.success('Task updated successfully')
      } else {
        // ✅ Call API to create new task
        await taskApi.create(formData)
        toast.success('Task created successfully')
      }

      router.push('/') // navigate back to home or task list
      router.refresh()
    } catch (error) {
      toast.error(isEdit ? 'Failed to update task' : 'Failed to create task')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-2xl mx-auto card space-y-6"
    >
      <h1 className="text-3xl font-bold text-gray-800">{isEdit ? 'Edit Task' : 'Create New Task'}</h1>

      {/* Title Field */}
      <div>
        <label className="label">Task Title *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter task title"
          className="input-field"
          required
        />
      </div>

      {/* Description Field */}
      <div>
        <label className="label">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter task description"
          rows={5}
          className="input-field resize-none"
        />
      </div>

      {/* Status & Priority */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Status</label>
          <select name="status" value={formData.status} onChange={handleChange} className="input-field">
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div>
          <label className="label">Priority</label>
          <select name="priority" value={formData.priority} onChange={handleChange} className="input-field">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex-1"
        >
          {loading ? 'Saving...' : isEdit ? 'Update Task' : 'Create Task'}
        </motion.button>

        <motion.button
          type="button"
          onClick={() => router.back()}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-secondary flex-1"
        >
          Cancel
        </motion.button>
      </div>
    </motion.form>
  )
}
