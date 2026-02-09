import TaskForm from '@/app/Comptoents/TaskForm/TaskForm'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Create Task - Task Management App',
  description: 'Create a new task',
}

export default function CreatePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">New Task</h1>
        <p className="text-gray-600">Fill in the details below to create a new task</p>
      </div>

      <TaskForm />
    </div>
  )
}

