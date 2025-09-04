using API.Models;
using Microsoft.EntityFrameworkCore;

namespace API.Services
{
	public class EmployeeService(AppDbContext context)
	{

		public async Task<Employee> AddUserAsync(Employee employee, int? id)
		{
			if (id is not null)
			{
				var existingEmployee = await GetByIdAsync(id.Value);
				if (existingEmployee is not null)
				{
					employee.Id = existingEmployee.Id;
					context.Entry(existingEmployee).CurrentValues.SetValues(employee);
				}
				else context.Employees.Add(employee);
			}
			else context.Employees.Add(employee);
			await context.SaveChangesAsync();
			return employee;
		}
		
		public async Task<Employee?> GetByIdAsync(int id)
		{
			Console.WriteLine("get");
			Console.WriteLine(id);
			return await context.Employees
				.Include(u => u.Department) 
				.FirstOrDefaultAsync(u => u.Id == id);
		}
		
		public async Task<int> DeleteByIdAsync(int id)
		{
			return await context.Employees.Where(u => u.Id == id).ExecuteDeleteAsync();
		}
		
		public async Task<List<Employee>> GetAllUsersAsync()
		{
			return await context.Employees
				.Include(u => u.Department)
				.ToListAsync();
		}

	}
}