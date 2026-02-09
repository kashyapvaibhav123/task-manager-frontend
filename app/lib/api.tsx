import axios from 'axios'

// ✅ Base URL for your deployed Django backend
const API_BASE_URL = 'https://task-manager-backend-2fx2.onrender.com/api'


const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Task API endpoints
export const taskApi = {
  // Get all tasks
  getAll: async () => {
    const { data } = await apiClient.get('/tasks/')
    return data
  },

  // Get task by ID
  getById: async (id: string) => {
    const { data } = await apiClient.get(`/tasks/${id}/`)
    return data
  },

  // Create new task
  create: async (task: { title: string; description: string; status: string; priority: string }) => {
    const { data } = await apiClient.post('/tasks/', task)
    return data
  },

  // Update task
  update: async (id: string, task: { title: string; description: string; status: string; priority: string }) => {
    const { data } = await apiClient.put(`/tasks/${id}/`, task)
    return data
  },

  // Delete task
  delete: async (id: string) => {
    const { data } = await apiClient.delete(`/tasks/${id}/`)
    return data
  },

  // Optional: Get task statistics
  getStats: async () => {
    const { data } = await apiClient.get('/tasks/stats/')
    return data
  },
}

// Weather API (optional)
export const weatherApi = {
  getWeather: async (city: string = 'London') => {
    try {
      const response = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=51.5074&longitude=-0.1278&current_weather=true`
      )
      return response.data
    } catch (error) {
      console.error('Weather API error:', error)
      throw error
    }
  },
}

export default apiClient
