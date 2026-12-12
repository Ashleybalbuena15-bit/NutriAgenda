
using Microsoft.EntityFrameworkCore;
using NutriAgenda.Application.DTOs;
using NutriAgenda.Application.Interfaces;
using NutriAgenda.Domain.Entities;

namespace NutriAgenda.Application.Services;

public class AppointmentService(IAppDbContext db)
{
    public async Task<List<AppointmentDto>> GetAllAsync(CancellationToken ct)
    {
        var query =
            from c in db.Citas.AsNoTracking()
            join p in db.Pacientes on c.PacienteId equals p.Id
            join n in db.Nutricionistas on c.NutricionistaId equals n.Id
            orderby c.FechaHora
            select new AppointmentDto(
                c.Id,
                p.Id,
                p.Nombre + " " + p.Apellido,
                n.Id,
                n.Nombre + " " + n.Apellido,
                c.FechaHora,
                c.DuracionMinutos,
                c.Estado.ToString(),
                c.Motivo
            );

        return await query.ToListAsync(ct);
    }

    public async Task<AppointmentDto> CreateAsync(
        CreateAppointmentRequest request,
        CancellationToken ct)
    {
        if (!await db.Pacientes.AnyAsync(
            p => p.Id == request.PacienteId && p.Activo, ct))
            throw new InvalidOperationException(
                "El paciente seleccionado no existe o estÃ¡ inactivo.");

        if (!await db.Nutricionistas.AnyAsync(
            n => n.Id == request.NutricionistaId && n.Activo, ct))
            throw new InvalidOperationException(
                "El nutricionista seleccionado no existe o estÃ¡ inactivo.");

        var start = DateTime.SpecifyKind(request.FechaHora, DateTimeKind.Utc);
        var end = start.AddMinutes(request.DuracionMinutos);

        var conflict = await db.Citas.AnyAsync(c =>
            c.NutricionistaId == request.NutricionistaId
            && c.Estado != EstadoCita.Cancelada
            && c.FechaHora < end
            && c.FechaHora.AddMinutes(c.DuracionMinutos) > start, ct);

        if (conflict)
            throw new InvalidOperationException(
                "El nutricionista ya tiene una cita en ese horario.");

        var appointment = new Cita(
            request.PacienteId,
            request.NutricionistaId,
            start,
            request.DuracionMinutos,
            request.Motivo);

        db.Citas.Add(appointment);
        await db.SaveChangesAsync(ct);

        var patient = await db.Pacientes.FindAsync(
            [request.PacienteId], ct);

        var nutritionist = await db.Nutricionistas.FindAsync(
            [request.NutricionistaId], ct);

        return new AppointmentDto(
            appointment.Id,
            patient!.Id,
            patient.ObtenerNombreCompleto(),
            nutritionist!.Id,
            nutritionist.ObtenerNombreCompleto(),
            appointment.FechaHora,
            appointment.DuracionMinutos,
            appointment.Estado.ToString(),
            appointment.Motivo);
    }

    public async Task<bool> UpdateStatusAsync(
        int id,
        string status,
        CancellationToken ct)
    {
        if (!Enum.TryParse<EstadoCita>(
            status, true, out var parsed))
            throw new ArgumentException("Estado no vÃ¡lido.");

        var appointment = await db.Citas.FirstOrDefaultAsync(
            c => c.Id == id, ct);

        if (appointment is null)
            return false;

        appointment.CambiarEstado(parsed);

        await db.SaveChangesAsync(ct);

        return true;
    }
}
