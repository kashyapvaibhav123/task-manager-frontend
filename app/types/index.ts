export interface Task {
  id: string
  title: string
  description: string
  status: 'todo' | 'in-progress' | 'completed'
  priority: 'low' | 'medium' | 'high'
  createdAt: string
  updatedAt: string
}

export interface TaskStats {
  total: number
  completed: number
  inProgress: number
  todo: number
  byPriority: {
    low: number
    medium: number
    high: number
  }
}

export interface Weather {
  current: {
    temperature_2m: number
    weather_code: number
    wind_speed_10m: number
  }
}