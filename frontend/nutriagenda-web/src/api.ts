import type { Appointment, Dashboard, Patient } from './types'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5080'

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  })
  if (!response.ok) {
    const body = await response.json().catch(() => null)
    throw new Error(body?.message || `Error ${response.status}: no se pudo completar la solicitud`)
  }
  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export const api = {
  dashboard: () => request<Dashboard>('/api/dashboard'),
  patients: (search = '') => request<Patient[]>(`/api/patients${search ? `?search=${encodeURIComponent(search)}` : ''}`),
  createPatient: (data: { nombre: string; apellido: string; correo: string; telefono: string; observaciones: string }) =>
    request<Patient>('/api/patients', { method: 'POST', body: JSON.stringify(data) }),
  appointments: () => request<Appointment[]>('/api/appointments'),
  createAppointment: (data: { pacienteId: number; nutricionistaId: number; fechaHora: string; duracionMinutos: number; motivo: string }) =>
    request<Appointment>('/api/appointments', { method: 'POST', body: JSON.stringify(data) }),
  updateAppointmentStatus: (id: number, estado: string) =>
    request<void>(`/api/appointments/${id}/status`, { method: 'PATCH', body: JSON.stringify({ estado }) }),
}
