using Microsoft.EntityFrameworkCore;
using NutriAgenda.Domain.Entities;

namespace NutriAgenda.Infrastructure.Data;

public static class DatabaseSeeder
{
    public static async Task SeedAsync(AppDbContext db)
    {
        await db.Database.EnsureCreatedAsync();
        if (await db.Pacientes.AnyAsync()) return;

        var nutritionist = new Nutricionista("Ashley", "Balbuena", "ashley.balbuena@nutriagenda.org", "809-555-0101", "NUT-001", "Nutrici\u00F3n cl\u00EDnica");
        db.Nutricionistas.Add(nutritionist);

        var patients = new[]
        {
            new Paciente("Mar\u00EDa", "G\u00F3mez", "maria.gomez@example.org", "809-555-0111", "Registro de demostraci\u00F3n"),
            new Paciente("Carlos", "P\u00E9rez", "carlos.perez@example.org", "809-555-0112", "Registro de demostraci\u00F3n"),
            new Paciente("Ana", "Rodr\u00EDguez", "ana.rodriguez@example.org", "809-555-0113", "Registro de demostraci\u00F3n")
        };

        db.Pacientes.AddRange(patients);
        await db.SaveChangesAsync();

        // Las citas de ejemplo se generan en el futuro.
        db.Citas.Add(new Cita(patients[0].Id, nutritionist.Id, DateTime.Now.Date.AddDays(1).AddHours(9), 45, "Consulta inicial"));
        db.Citas.Add(new Cita(patients[1].Id, nutritionist.Id, DateTime.Now.Date.AddDays(1).AddHours(10), 45, "Seguimiento"));
        await db.SaveChangesAsync();
    }
}
