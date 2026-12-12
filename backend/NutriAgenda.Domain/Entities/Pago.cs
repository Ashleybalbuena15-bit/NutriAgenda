namespace NutriAgenda.Domain.Entities;

public class Pago
{
    public int Id { get; private set; }
    public int PacienteId { get; private set; }
    public decimal Monto { get; private set; }
    public DateTime FechaPago { get; private set; }
    public string Metodo { get; private set; } = string.Empty;
    public string Estado { get; private set; } = "Registrado";

    private Pago() { }
    public Pago(int pacienteId, decimal monto, string metodo)
    {
        if (pacienteId <= 0) throw new ArgumentException("Paciente obligatorio.");
        if (monto <= 0) throw new ArgumentOutOfRangeException(nameof(monto), "El monto debe ser mayor que cero.");
        PacienteId = pacienteId; Monto = monto; Metodo = string.IsNullOrWhiteSpace(metodo) ? "No especificado" : metodo.Trim();
        FechaPago = DateTime.UtcNow;
    }
}
