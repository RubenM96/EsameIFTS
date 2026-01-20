using ApiEsame.Models;
using ApiEsame.Repository;
using Microsoft.AspNetCore.Mvc;

namespace ApiEsame.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProduzioniController : Controller
{
    private readonly ProduzioneRepository _repository;

    public ProduzioniController(ProduzioneRepository repository)
    {
        _repository = repository;
    }


    // GET: api/produzioni
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var produzioni = await _repository.GetAllAsync();
        return Ok(produzioni);
    }


    // GET: api/produzioni/{id}
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var produzione = await _repository.GetByIdAsync(id);
        if (produzione == null)
            return NotFound();

        return Ok(produzione);
    }


    // POST: api/produzioni
    [HttpPost]
    public async Task<IActionResult> Create(Produzione produzione)
    {
        var nuovaProduzione = await _repository.CreateAsync(produzione);
        return CreatedAtAction(nameof(GetById), new { id = nuovaProduzione.Id }, nuovaProduzione);
    }

}
