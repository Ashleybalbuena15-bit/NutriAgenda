namespace NutriAgenda.Domain.Entities;

public class PlanAlimenticio
{
    public int Id { get; private set; }
    public int PacienteId { get; private set; }
    public string Nombre { get; private set; } = string.Empty;
    public DateTime FechaInicio { get; private set; }
    public DateTime FechaFin { get; private set; }
    public string Descripcion { get; private set; } = string.Empty;
    public bool Activo { get; private set; }

    private PlanAlimenticio() { }
    public PlanAlimenticio(int pacienteId, string nombre, DateTime inicio, DateTime fin, string descripcion)
    {
        if (pacienteId <= 0) throw new ArgumentException("Paciente obligatorio.");
        if (fin.Date < inicio.Date) throw new ArgumentException("La fecha final no puede ser anterior a la inicial.");
        PacienteId = pacienteId; Nombre = string.IsNullOrWhiteSpace(nombre) ? throw new ArgumentException("Nombre obligatorio.") : nombre.Trim();
        FechaInicio = inicio; FechaFin = fin; Descripcion = descripcion?.Trim() ?? ""; Activo = true;
    }
}
