using API.Models;
using API.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddOpenApi();

builder.Services.AddDbContext<AppDbContext>(options =>
{
	var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
	options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString));
});

builder.Services.AddScoped<EmployeeService>();
builder.Services.AddScoped<DepartmentService>();


// Autoriser CORS pour le frontend local
builder.Services.AddCors(options =>
{
	options.AddPolicy("AllowFrontendDev", policy =>
	{
		policy
			.WithOrigins("http://localhost:5173", "http://localhost:3000") // autorise uniquement ce domaine
			.AllowAnyHeader()
			.AllowAnyMethod();
	});
});


var app = builder.Build();
app.MapControllers();


// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
	app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseCors("AllowFrontendDev");

app.UseAuthorization();
app.Run();
