namespace NutriAgenda.Domain.Entities;

public class Consulta
{
    public int Id { get; private set; }
    public int CitaId { get; private set; }
    public DateTime Fecha { get; private set; }
    public string Observaciones { get; private set; } = string.Empty;
    public string? Recomendaciones { get; private set; }

    private Consulta() { }
    public Consulta(int citaId, string observaciones, string? recomendaciones)
    {
        if (citaId <= 0) throw new ArgumentException("La cita es obligatoria.");
        CitaId = citaId;
        Observaciones = string.IsNullOrWhiteSpace(observaciones) ? throw new ArgumentException("Las observaciones son obligatorias.") : observaciones.Trim();
        Recomendaciones = recomendaciones?.Trim();
        Fecha = DateTime.UtcNow;
    }
}
