using Microsoft.AspNetCore.Mvc;
using NutriAgenda.Application.Services;

namespace NutriAgenda.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DashboardController(DashboardService service) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> Get(CancellationToken ct) => Ok(await service.GetAsync(ct));
}
