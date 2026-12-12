namespace NutriAgenda.Application.DTOs;

public record PatientDto(int Id, string Nombre, string Apellido, string Correo, string Telefono, DateTime FechaRegistro, string? Observaciones);
public record CreatePatientRequest(string Nombre, string Apellido, string Correo, string Telefono, string? Observaciones);
public record DashboardDto(int TotalPacientes, int CitasHoy, int CitasPendientes, int ConsultasCompletadas);
public record AppointmentDto(int Id, int PacienteId, string Paciente, int NutricionistaId, string Nutricionista, DateTime FechaHora, int DuracionMinutos, string Estado, string? Motivo);
public record CreateAppointmentRequest(int PacienteId, int NutricionistaId, DateTime FechaHora, int DuracionMinutos, string? Motivo);
public record UpdateAppointmentStatusRequest(string Estado);
