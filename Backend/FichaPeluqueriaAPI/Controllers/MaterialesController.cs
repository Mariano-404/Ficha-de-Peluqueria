using AutoMapper;
using FichaPeluqueriaAPI.DTOs;
using FichaPeluqueriaAPI.Entidades;
using FichaPeluqueriaAPI.Utilidades;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.OutputCaching;

namespace FichaPeluqueriaAPI.Controllers
{
    [Route("api/materiales")]
    [ApiController]
    public class MaterialesController: ControllerBase
    {
        private readonly IOutputCacheStore outputCache;
        private readonly AplicationDBContext context;
        private readonly IMapper mapper;

        public MaterialesController(IOutputCacheStore outputCache, AplicationDBContext context, IMapper mapper)
        {
            this.outputCache = outputCache;
            this.context = context;
            this.mapper = mapper;
        }

        [HttpPost]
        public async Task<IActionResult> Post([FromBody] MaterialesCreacionDTO materialesCreacionDTO)
        {
            var materiales = mapper.Map<Materiales>(materialesCreacionDTO);
            context.Add(materiales);
            await context.SaveChangesAsync();
            return CreatedAtRoute("", new { id = materiales.id }, materiales);
        }
    }
}
