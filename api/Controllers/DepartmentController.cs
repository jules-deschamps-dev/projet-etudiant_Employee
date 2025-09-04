using API.Models;
using API.Services;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
	[ApiController]
	[Route("api/[controller]")]
	public class DepartmentsController(DepartmentService service) : ControllerBase
	{

		[HttpPost]
		public async Task<ActionResult<Department>> Create(Department department)
		{
			var created = await service.AddDepartmentAsync(department);
			return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
		}

		[HttpGet]
		public async Task<ActionResult<List<Department>>> GetAll()
		{
			var list = await service.GetAllDepartmentsAsync();
			return Ok(list);
		}

		[HttpGet("{id}")]
		public async Task<ActionResult<Department>> GetById(int id)
		{
			var dept = await service.GetByIdAsync(id);
			if (dept == null) return NotFound();
			return Ok(dept);
		}
	}
}