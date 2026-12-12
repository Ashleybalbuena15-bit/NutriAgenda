namespace NutriAgenda.Domain.Entities;

public enum EstadoCita { Programada, Confirmada, Completada, Cancelada }

public class Cita
{
    public int Id { get; private set; }
    public int PacienteId { get; private set; }
    public int NutricionistaId { get; private set; }
    public DateTime FechaHora { get; private set; }
    public int DuracionMinutos { get; private set; }
    public EstadoCita Estado { get; private set; } = EstadoCita.Programada;
    public string? Motivo { get; private set; }

    private Cita() { }

    public Cita(int pacienteId, int nutricionistaId, DateTime fechaHora, int duracionMinutos, string? motivo)
    {
        if (pacienteId <= 0 || nutricionistaId <= 0) throw new ArgumentException("Paciente y nutricionista son obligatorios.");
        if (duracionMinutos is < 15 or > 180) throw new ArgumentOutOfRangeException(nameof(duracionMinutos), "La duraciÃ³n debe estar entre 15 y 180 minutos.");
        if (fechaHora <= DateTime.UtcNow) throw new ArgumentException("La cita debe programarse en una fecha futura.");
        PacienteId = pacienteId; NutricionistaId = nutricionistaId;
        FechaHora = DateTime.SpecifyKind(fechaHora, DateTimeKind.Utc); DuracionMinutos = duracionMinutos; Motivo = motivo?.Trim();
    }

    public void CambiarEstado(EstadoCita estado) => Estado = estado;
    public void Reprogramar(DateTime fechaHora)
    {
        if (fechaHora <= DateTime.UtcNow) throw new ArgumentException("La nueva fecha debe ser futura.");
        FechaHora = DateTime.SpecifyKind(fechaHora, DateTimeKind.Utc);
    }
}
