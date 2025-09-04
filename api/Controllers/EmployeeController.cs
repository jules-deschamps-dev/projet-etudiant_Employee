using API.Models;
using API.Services;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
	[ApiController]
	[Route("api/[controller]")]
	public class EmployeesController(EmployeeService service) : ControllerBase
	{
		[HttpPost("{id?}")]
		public async Task<ActionResult<Employee>> Create([FromBody] Employee employee, int? id = null)
		{
			var createdUser = await service.AddUserAsync(employee, id);
			return CreatedAtAction(nameof(Create), new { id = createdUser.Id }, createdUser);
		}
		
		[HttpGet("{id}")]
		public async Task<ActionResult<Employee>> GetUser(int id)
		{
			var user = await service.GetByIdAsync(id);
			if (user == null) return NotFound();
			return Ok(user);
		}
		
		[HttpDelete("{id}")]
		public async Task<ActionResult<Employee>> DeleteUser(int id)
		{
			await service.DeleteByIdAsync(id);
			return Ok();
		}
		
		[HttpGet]
		public async Task<ActionResult<List<Employee>>> GetAllUsers()
		{
			var users = await service.GetAllUsersAsync();
			return Ok(users);
		}
		
	}
}