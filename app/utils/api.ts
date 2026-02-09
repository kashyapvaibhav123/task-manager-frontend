// app/utils/api.ts
export const API_BASE_URL = 'https://task-manager-backend-3use.onrender.com/api/'

export async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const res = await fetch(API_BASE_URL + endpoint, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers, // allow custom headers
    },
    ...options,
  })

  if (!res.ok) {
    const errorData = await res.json()
    throw new Error(JSON.stringify(errorData))
  }

  return res.json()
}
