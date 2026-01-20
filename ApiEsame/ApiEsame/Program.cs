using ApiEsame;
using ApiEsame.Repository;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

//stringa di connessione al database MySQL che chiama il JSON DefaultConnection dell'appsettings.json con i parametri di autenticazione al db
builder.Services.AddDbContext<ApiDbContext>(options => 
    options.UseMySql(builder.Configuration.GetConnectionString("DefaultConnection"),
    new MySqlServerVersion(new Version(8, 0, 34))));

builder.Services.AddControllers();

builder.Services.AddScoped<ImpiantoRepository>();
builder.Services.AddScoped<ProduzioneRepository>();

//permettere le chiamate da Next.js 
builder.Services.AddCors(options => {
    options.AddPolicy("AllowNextJs", policy => {
        policy.WithOrigins("http://localhost:3000").AllowAnyHeader().AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseHttpsRedirection();

app.UseCors("AllowNextJs");

app.UseAuthorization();

app.MapControllers();

app.Run();
