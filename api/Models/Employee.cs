using System;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace API.Models
{
	public class Employee
	{
		[Key] public int Id { get; set; }
		[Required] [MaxLength(100)] public string FirstName { get; set; } = string.Empty;
		[Required] [MaxLength(100)] public string LastName { get; set; } = string.Empty;
		[Required] public DateOnly StartDate { get; set; }
		public Department? Department { get; set; }
		
		[Required] public required int DepartmentId { get; set; }
		[Required] public DateOnly DateOfBirth { get; set; }

		[Required] [MaxLength(200)] public string Street { get; set; } = string.Empty;

		[Required] [MaxLength(100)]
		public string City { get; set; } = string.Empty;

		[Required] [MaxLength(100)]
		public string State { get; set; } = string.Empty;

		[Required] [MaxLength(20)]
		public string ZipCode { get; set; } = string.Empty;
	}
}