namespace NutriAgenda.Domain.Entities;

public abstract class Persona
{
    public int Id { get; protected set; }
    public string Nombre { get; private set; }
    public string Apellido { get; private set; }
    public string Correo { get; private set; }
    public string Telefono { get; private set; }

    protected Persona(string nombre, string apellido, string correo, string telefono)
    {
        Nombre = Requerido(nombre, nameof(nombre));
        Apellido = Requerido(apellido, nameof(apellido));
        Correo = Requerido(correo, nameof(correo));
        Telefono = telefono?.Trim() ?? string.Empty;
    }

    public void ActualizarContacto(string correo, string telefono)
    {
        Correo = Requerido(correo, nameof(correo));
        Telefono = telefono?.Trim() ?? string.Empty;
    }

    public abstract string ObtenerNombreCompleto();

    protected static string Requerido(string valor, string campo)
    {
        if (string.IsNullOrWhiteSpace(valor))
            throw new ArgumentException($"El campo {campo} es obligatorio.");
        return valor.Trim();
    }
}
