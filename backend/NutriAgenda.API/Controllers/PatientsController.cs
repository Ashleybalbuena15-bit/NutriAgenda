using Microsoft.AspNetCore.Mvc;
using NutriAgenda.Application.DTOs;
using NutriAgenda.Application.Services;

namespace NutriAgenda.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PatientsController(PatientService service) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> Get([FromQuery] string? search, CancellationToken ct)
        => Ok(await service.GetAllAsync(search, ct));

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id, CancellationToken ct)
    {
        var patient = await service.GetByIdAsync(id, ct);
        return patient is null ? NotFound() : Ok(patient);
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreatePatientRequest request, CancellationToken ct)
    {
        try
        {
            var patient = await service.CreateAsync(request, ct);
            return CreatedAtAction(nameof(GetById), new { id = patient.Id }, patient);
        }
        catch (ArgumentException ex) { return BadRequest(new { message = ex.Message }); }
        catch (InvalidOperationException ex) { return Conflict(new { message = ex.Message }); }
    }
}
