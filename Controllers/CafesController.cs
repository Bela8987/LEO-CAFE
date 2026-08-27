using Microsoft.AspNetCore.Mvc;

namespace Leo_cafe_site.Controllers;

public class CafesController : Controller
{
    public IActionResult Index() => View();
}
