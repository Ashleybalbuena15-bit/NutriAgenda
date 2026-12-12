namespace NutriAgenda.Domain.Entities;

public class Seguimiento
{
    public int Id { get; private set; }
    public int PacienteId { get; private set; }
    public DateTime Fecha { get; private set; }
    public decimal PesoKg { get; private set; }
    public decimal AlturaM { get; private set; }
    public decimal? CinturaCm { get; private set; }
    public string? Notas { get; private set; }

    private Seguimiento() { }
    public Seguimiento(int pacienteId, decimal pesoKg, decimal alturaM, decimal? cinturaCm, string? notas)
    {
        if (pacienteId <= 0) throw new ArgumentException("Paciente obligatorio.");
        if (pesoKg <= 0 || alturaM <= 0) throw new ArgumentOutOfRangeException(nameof(pesoKg), "Peso y altura deben ser positivos.");
        PacienteId = pacienteId; PesoKg = pesoKg; AlturaM = alturaM; CinturaCm = cinturaCm; Notas = notas?.Trim(); Fecha = DateTime.UtcNow;
    }
}
