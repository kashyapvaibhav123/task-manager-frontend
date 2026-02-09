'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import toast from 'react-hot-toast'

import Loader from '@/app/Comptoents/Loader/Loader'
import TaskForm from '@/app/Comptoents/TaskForm/TaskForm'
import { Task } from '@/app/types'
import { taskApi } from '@/app/lib/api'

export default function EditTaskPage() {
  const params = useParams()
  const id = params.id as string

  const [task, setTask] = useState<Task | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      fetchTask()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const fetchTask = async () => {
    try {
      setLoading(true)
      const data = await taskApi.getById(id)
      setTask(data)
    } catch (error) {
      toast.error('Failed to fetch task')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loader />
  }

  if (!task) {
    return <div className="text-center py-12 text-gray-500">Task not found</div>
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Edit Task</h1>
        <p className="text-gray-600">Update the task details below</p>
      </div>

      <TaskForm isEdit={true} task={task} />
    </div>
  )
}

