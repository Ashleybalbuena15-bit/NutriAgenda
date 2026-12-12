using Microsoft.EntityFrameworkCore;
using NutriAgenda.Application.Interfaces;
using NutriAgenda.Domain.Entities;

namespace NutriAgenda.Infrastructure.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options), IAppDbContext
{
    public DbSet<Paciente> Pacientes => Set<Paciente>();
    public DbSet<Nutricionista> Nutricionistas => Set<Nutricionista>();
    public DbSet<Cita> Citas => Set<Cita>();
    public DbSet<Consulta> Consultas => Set<Consulta>();
    public DbSet<PlanAlimenticio> PlanesAlimenticios => Set<PlanAlimenticio>();
    public DbSet<Pago> Pagos => Set<Pago>();
    public DbSet<Seguimiento> Seguimientos => Set<Seguimiento>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Paciente>().ToTable("Pacientes").HasKey(x => x.Id);
        modelBuilder.Entity<Paciente>().Property(x => x.Nombre).HasMaxLength(100).IsRequired();
        modelBuilder.Entity<Paciente>().Property(x => x.Apellido).HasMaxLength(100).IsRequired();
        modelBuilder.Entity<Paciente>().Property(x => x.Correo).HasMaxLength(180).IsRequired();
        modelBuilder.Entity<Paciente>().HasIndex(x => x.Correo).IsUnique();

        modelBuilder.Entity<Nutricionista>().ToTable("Nutricionistas").HasKey(x => x.Id);
        modelBuilder.Entity<Nutricionista>().Property(x => x.NumeroLicencia).HasMaxLength(60).IsRequired();

        modelBuilder.Entity<Cita>().ToTable("Citas").HasKey(x => x.Id);
        modelBuilder.Entity<Cita>().Property(x => x.Estado).HasConversion<string>().HasMaxLength(20);
        modelBuilder.Entity<Cita>().HasOne<Paciente>().WithMany().HasForeignKey(x => x.PacienteId).OnDelete(DeleteBehavior.Restrict);
        modelBuilder.Entity<Cita>().HasOne<Nutricionista>().WithMany().HasForeignKey(x => x.NutricionistaId).OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Consulta>().ToTable("Consultas").HasKey(x => x.Id);
        modelBuilder.Entity<Consulta>().HasOne<Cita>().WithMany().HasForeignKey(x => x.CitaId).OnDelete(DeleteBehavior.Restrict);
        modelBuilder.Entity<PlanAlimenticio>().ToTable("PlanesAlimenticios").HasKey(x => x.Id);
        modelBuilder.Entity<PlanAlimenticio>().HasOne<Paciente>().WithMany().HasForeignKey(x => x.PacienteId).OnDelete(DeleteBehavior.Restrict);
        modelBuilder.Entity<Pago>().ToTable("Pagos").HasKey(x => x.Id);
        modelBuilder.Entity<Pago>().Property(x => x.Monto).HasPrecision(12, 2);
        modelBuilder.Entity<Pago>().HasOne<Paciente>().WithMany().HasForeignKey(x => x.PacienteId).OnDelete(DeleteBehavior.Restrict);
        modelBuilder.Entity<Seguimiento>().ToTable("Seguimientos").HasKey(x => x.Id);
        modelBuilder.Entity<Seguimiento>().Property(x => x.PesoKg).HasPrecision(6, 2);
        modelBuilder.Entity<Seguimiento>().Property(x => x.AlturaM).HasPrecision(4, 2);
        modelBuilder.Entity<Seguimiento>().HasOne<Paciente>().WithMany().HasForeignKey(x => x.PacienteId).OnDelete(DeleteBehavior.Restrict);
    }
}
