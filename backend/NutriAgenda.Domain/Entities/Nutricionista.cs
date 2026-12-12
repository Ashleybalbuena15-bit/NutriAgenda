namespace NutriAgenda.Domain.Entities;

public class Nutricionista : Persona
{
    public string NumeroLicencia { get; private set; }
    public string Especialidad { get; private set; }
    public bool Activo { get; private set; } = true;

    private Nutricionista() : base("Pendiente", "Pendiente", "pendiente@local.test", "")
    { NumeroLicencia = "PENDIENTE"; Especialidad = "General"; }

    public Nutricionista(string nombre, string apellido, string correo, string telefono, string numeroLicencia, string especialidad)
        : base(nombre, apellido, correo, telefono)
    {
        NumeroLicencia = Requerido(numeroLicencia, nameof(numeroLicencia));
        Especialidad = Requerido(especialidad, nameof(especialidad));
    }

    public override string ObtenerNombreCompleto() => $"Lic. {Nombre} {Apellido}";
}
