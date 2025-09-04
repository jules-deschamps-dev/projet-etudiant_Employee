using System.ComponentModel.DataAnnotations;

namespace API.Models
{
	public class Department
	{
		[Key] public int Id { get; set; }

		[Required]
		[MaxLength(255)]
		public required string Name { get; set; }

		public int Order { get; set; } = 1;
		public bool IsActive { get; set; } = true;
	}
}