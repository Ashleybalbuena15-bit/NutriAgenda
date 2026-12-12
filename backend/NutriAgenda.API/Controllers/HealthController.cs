using Microsoft.AspNetCore.Mvc;

namespace NutriAgenda.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HealthController : ControllerBase
{
    [HttpGet]
    public IActionResult Get() => Ok(new { status = "healthy", application = "NutriAgenda API", timestamp = DateTimeOffset.UtcNow });
}
