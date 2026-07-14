using AutoMapper;
using FichaPeluqueriaAPI.DTOs;
using FichaPeluqueriaAPI.Entidades;
using FichaPeluqueriaAPI.Utilidades;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.OutputCaching;


namespace FichaPeluqueriaAPI.Controllers
{
    [Route("api/trabajos")]
    [ApiController]
    public class TrabajoController : ControllerBase
    {
        private readonly IOutputCacheStore outputCache;
        private readonly AplicationDBContext context;
        private readonly IMapper mapper;

        public TrabajoController(IOutputCacheStore outputCache, AplicationDBContext context, IMapper mapper)
        {
            this.outputCache = outputCache;
            this.context = context;
            this.mapper = mapper;
        }

        [HttpPost]
        public async Task<IActionResult> Post([FromBody] TrabajoCreacionDTO trabajoCreacionDTO)
        {
            var trabajo = mapper.Map<Trabajo>(trabajoCreacionDTO);
            context.Add(trabajo);
            await context.SaveChangesAsync();
            return CreatedAtRoute("", new { id = trabajo.id }, trabajo);
        }

    }
}
