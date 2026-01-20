using ApiEsame.Models;
using Microsoft.EntityFrameworkCore;

namespace ApiEsame.Repository;

public class ProduzioneRepository
{
    private readonly ApiDbContext _context;

    public ProduzioneRepository(ApiDbContext context)
    {
        _context = context;
    }

    // GET all
    public async Task<List<Produzione>> GetAllAsync()
    {
        return await _context.produzioni.ToListAsync();
    }

    // GET by id
    public async Task<Produzione?> GetByIdAsync(int id)
    {
        return await _context.produzioni
            .FirstOrDefaultAsync(p => p.Id == id);
    }

    // POST
    public async Task<Produzione> CreateAsync(Produzione produzione)
    {
        _context.produzioni.Add(produzione);
        await _context.SaveChangesAsync();
        return produzione;
    }

}
