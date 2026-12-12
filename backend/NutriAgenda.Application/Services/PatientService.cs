using Microsoft.EntityFrameworkCore;
using NutriAgenda.Application.DTOs;
using NutriAgenda.Application.Interfaces;
using NutriAgenda.Domain.Entities;

namespace NutriAgenda.Application.Services;

public class PatientService(IAppDbContext db)
{
    public async Task<List<PatientDto>> GetAllAsync(string? search, CancellationToken ct)
    {
        var query = db.Pacientes.AsNoTracking().Where(p => p.Activo);
        if (!string.IsNullOrWhiteSpace(search))
            query = query.Where(p => p.Nombre.Contains(search) || p.Apellido.Contains(search) || p.Correo.Contains(search));
        return await query.OrderBy(p => p.Apellido).ThenBy(p => p.Nombre)
            .Select(p => new PatientDto(p.Id, p.Nombre, p.Apellido, p.Correo, p.Telefono, p.FechaRegistro, p.Observaciones))
            .ToListAsync(ct);
    }

    // Sobrecarga didáctica: búsqueda por identificador.
    public async Task<PatientDto?> GetByIdAsync(int id, CancellationToken ct)
    {
        return await db.Pacientes.AsNoTracking().Where(p => p.Id == id && p.Activo)
            .Select(p => new PatientDto(p.Id, p.Nombre, p.Apellido, p.Correo, p.Telefono, p.FechaRegistro, p.Observaciones))
            .FirstOrDefaultAsync(ct);
    }

    public async Task<PatientDto> CreateAsync(CreatePatientRequest request, CancellationToken ct)
    {
        if (await db.Pacientes.AnyAsync(p => p.Correo == request.Correo, ct))
            throw new InvalidOperationException("Ya existe un paciente con ese correo.");
        var patient = new Paciente(request.Nombre, request.Apellido, request.Correo, request.Telefono, request.Observaciones);
        db.Pacientes.Add(patient);
        await db.SaveChangesAsync(ct);
        return new PatientDto(patient.Id, patient.Nombre, patient.Apellido, patient.Correo, patient.Telefono, patient.FechaRegistro, patient.Observaciones);
    }
}
