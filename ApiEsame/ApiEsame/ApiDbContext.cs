using ApiEsame.Models;
using Microsoft.EntityFrameworkCore;
namespace ApiEsame;

public class ApiDbContext : DbContext
{
    public ApiDbContext(DbContextOptions<ApiDbContext> options) : base(options)
    {
    }

    public DbSet<Impianto> impianti { get; set; }
    public DbSet<Produzione> produzioni { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Impianto>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.NomeParco).HasMaxLength(100);
            entity.Property(e => e.Latitudine).HasPrecision(9, 6);
            entity.Property(e => e.Longitudine).HasPrecision(9, 6);
            entity.Property(e => e.CapacitaMaxKw).HasPrecision(10, 2);
        });

        modelBuilder.Entity<Produzione>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.KwhProdotti).HasPrecision(12, 2);
            entity.Property(e => e.OreFunzionamento).HasPrecision(4, 2);
        });
    }


}
