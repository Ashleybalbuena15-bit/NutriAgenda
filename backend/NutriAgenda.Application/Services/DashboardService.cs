using Microsoft.EntityFrameworkCore;
using NutriAgenda.Application.DTOs;
using NutriAgenda.Application.Interfaces;
using NutriAgenda.Domain.Entities;

namespace NutriAgenda.Application.Services;

public class DashboardService(IAppDbContext db)
{
    public async Task<DashboardDto> GetAsync(CancellationToken ct)
    {
        TimeZoneInfo dominicanTimeZone;

        try
        {
            dominicanTimeZone = TimeZoneInfo.FindSystemTimeZoneById(
                "America/Santo_Domingo");
        }
        catch (TimeZoneNotFoundException)
        {
            dominicanTimeZone = TimeZoneInfo.FindSystemTimeZoneById(
                "SA Western Standard Time");
        }

        var nowDominican = TimeZoneInfo.ConvertTimeFromUtc(
            DateTime.UtcNow, dominicanTimeZone);

        var todayLocal = DateTime.SpecifyKind(
            nowDominican.Date, DateTimeKind.Unspecified);

        var tomorrowLocal = todayLocal.AddDays(1);

        var startUtc = TimeZoneInfo.ConvertTimeToUtc(
            todayLocal, dominicanTimeZone);

        var endUtc = TimeZoneInfo.ConvertTimeToUtc(
            tomorrowLocal, dominicanTimeZone);

        return new DashboardDto(
            await db.Pacientes.CountAsync(p => p.Activo, ct),

            await db.Citas.CountAsync(c =>
                c.FechaHora >= startUtc &&
                c.FechaHora < endUtc &&
                c.Estado != EstadoCita.Cancelada, ct),

            await db.Citas.CountAsync(c =>
                c.Estado == EstadoCita.Programada ||
                c.Estado == EstadoCita.Confirmada, ct),

            await db.Citas.CountAsync(c =>
                c.Estado == EstadoCita.Completada, ct));
    }
}
