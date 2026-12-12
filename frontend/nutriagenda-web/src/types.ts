export type Patient = {
  id: number; nombre: string; apellido: string; correo: string; telefono: string;
  fechaRegistro: string; observaciones?: string | null
}
export type Appointment = {
  id: number; pacienteId: number; paciente: string; nutricionistaId: number;
  nutricionista: string; fechaHora: string; duracionMinutos: number; estado: string; motivo?: string | null
}
export type Dashboard = { totalPacientes: number; citasHoy: number; citasPendientes: number; consultasCompletadas: number }
