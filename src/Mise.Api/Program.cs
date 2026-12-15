using Mise.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var connectionString = builder.Configuration.GetConnectionString("Mise")
 ?? throw new InvalidOperationException("Connection string 'Mise' não encontrada. Configure com: dotnet user-secrets set \"ConnectionStrings:Mise\" \"...\""); 

builder.Services.AddInfrastructure(connectionString);


var app = builder.Build();



// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
