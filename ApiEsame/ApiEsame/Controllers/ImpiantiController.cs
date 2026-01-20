using ApiEsame.Models;
using ApiEsame.Repository;
using Microsoft.AspNetCore.Mvc;

namespace ApiEsame.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ImpiantiController : Controller
{
    private readonly ImpiantoRepository _repository;

    public ImpiantiController(ImpiantoRepository repository)
    {
        _repository = repository;
    }

    // GET: api/impianti
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var impianti = await _repository.GetAllAsync();
        return Ok(impianti);
    }

    // GET: api/impianti/{id}
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var impianto = await _repository.GetByIdAsync(id);
        if (impianto == null)
            return NotFound();

        return Ok(impianto);
    }

    // POST: api/impianti
    [HttpPost]
    public async Task<IActionResult> Create(Impianto impianto)
    {
        var nuovoImpianto = await _repository.CreateAsync(impianto);
        return CreatedAtAction(nameof(GetById), new { id = nuovoImpianto.Id }, nuovoImpianto);
    }

}
