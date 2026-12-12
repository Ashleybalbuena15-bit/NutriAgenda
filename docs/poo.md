# Aplicación de Programación Orientada a Objetos

- **Abstracción:** `Persona` define los datos y el contrato común de personas del sistema.
- **Herencia:** `Paciente` y `Nutricionista` heredan de `Persona`.
- **Encapsulamiento:** propiedades con setters privados y operaciones explícitas para modificar estado.
- **Polimorfismo:** `ObtenerNombreCompleto()` se declara abstracto y se implementa en las clases derivadas.
- **Constructores:** inicializan entidades y verifican invariantes.
- **Sobrecarga:** `PatientService.GetAllAsync(search, ct)` permite consultar el listado con o sin filtro, mientras `GetByIdAsync(id, ct)` resuelve la búsqueda por identificador. Para demostrar sobrecarga estricta de mismo nombre, se puede añadir `BuscarPaciente(int id)` y `BuscarPaciente(string nombre)` en una clase de dominio/aplicación en la siguiente iteración.

## Ejemplo
```csharp
public abstract class Persona
{
    public abstract string ObtenerNombreCompleto();
}

public class Paciente : Persona
{
    public override string ObtenerNombreCompleto() => $"{Nombre} {Apellido}";
}
```
