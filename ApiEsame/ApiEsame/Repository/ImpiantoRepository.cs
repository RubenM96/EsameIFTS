using ApiEsame.Models;
using Microsoft.EntityFrameworkCore;

namespace ApiEsame.Repository;

public class ImpiantoRepository
{
    private readonly ApiDbContext _context;

    public ImpiantoRepository(ApiDbContext context)
    {
        _context = context;
    }

    // GET all
    public async Task<List<Impianto>> GetAllAsync()
    {
        return await _context.impianti
            .ToListAsync();
    }

    // GET by id
    public async Task<Impianto?> GetByIdAsync(int id)
    {
        return await _context.impianti
            .FirstOrDefaultAsync(i => i.Id == id);
    }

    // POST
    public async Task<Impianto> CreateAsync(Impianto impianto)
    {
        _context.impianti.Add(impianto);
        await _context.SaveChangesAsync();
        return impianto;
    }
}
