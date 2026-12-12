using Microsoft.EntityFrameworkCore;
using NutriAgenda.Domain.Entities;

namespace NutriAgenda.Application.Interfaces;

public interface IAppDbContext
{
    DbSet<Paciente> Pacientes { get; }
    DbSet<Nutricionista> Nutricionistas { get; }
    DbSet<Cita> Citas { get; }
    DbSet<Consulta> Consultas { get; }
    DbSet<PlanAlimenticio> PlanesAlimenticios { get; }
    DbSet<Pago> Pagos { get; }
    DbSet<Seguimiento> Seguimientos { get; }
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
