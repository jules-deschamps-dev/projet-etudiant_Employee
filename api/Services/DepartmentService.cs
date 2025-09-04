using API.Models;
using Microsoft.EntityFrameworkCore;

namespace API.Services
{
	public class DepartmentService(AppDbContext context)
	{
		public async Task<Department> AddDepartmentAsync(Department department)
		{
			context.Departments.Add(department);
			await context.SaveChangesAsync();
			return department;
		}

		public async Task<List<Department>> GetAllDepartmentsAsync()
		{
			return await context.Departments
				.OrderBy(d => d.Order)
				.ToListAsync();
		}

		public async Task<Department?> GetByIdAsync(int id)
		{
			return await context.Departments.FindAsync(id);
		}
	}
}