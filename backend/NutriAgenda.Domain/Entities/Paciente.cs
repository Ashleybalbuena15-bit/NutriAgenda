namespace NutriAgenda.Domain.Entities;

public class Paciente : Persona
{
    public DateTime FechaRegistro { get; private set; }
    public string? Observaciones { get; private set; }
    public bool Activo { get; private set; } = true;

    private Paciente() : base("Pendiente", "Pendiente", "pendiente@local.test", "") { }

    public Paciente(string nombre, string apellido, string correo, string telefono, string? observaciones = null)
        : base(nombre, apellido, correo, telefono)
    {
        FechaRegistro = DateTime.UtcNow;
        Observaciones = observaciones?.Trim();
    }

    public override string ObtenerNombreCompleto() => $"{Nombre} {Apellido}";

    public void ActualizarDatos(string nombre, string apellido, string correo, string telefono, string? observaciones)
    {
        // La identidad se mantiene inmutable en esta primera versión.
        ActualizarContacto(correo, telefono);
        Observaciones = observaciones?.Trim();
    }

    public void Desactivar() => Activo = false;
}
