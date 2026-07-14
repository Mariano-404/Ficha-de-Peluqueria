using AutoMapper;
using AutoMapper.QueryableExtensions;
using FichaPeluqueriaAPI.DTOs;
using FichaPeluqueriaAPI.Entidades;
using FichaPeluqueriaAPI.Utilidades;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.TagHelpers;
using Microsoft.AspNetCore.OutputCaching;
using Microsoft.EntityFrameworkCore;

namespace FichaPeluqueriaAPI.Controllers
{
    [Route("api/clientas")]
    [ApiController]
    public class ClientasControllers : ControllerBase
    {
        private readonly IOutputCacheStore outputCache;
        private readonly AplicationDBContext context;
        private readonly IMapper mapper;
        private const string cacheTag = "clientas";

        public ClientasControllers(IOutputCacheStore outputCache, AplicationDBContext context, IMapper mapper)
        {
            this.outputCache = outputCache;
            this.context = context;
            this.mapper = mapper;
        }

        [HttpGet(Name ="ObtenerTodasLasClientas" )]
        [OutputCache(Tags = [cacheTag])]
        public async Task<List<ClientasDTO>> get([FromQuery] PaginacionDTO paginacion)
        {
            var queryable = context.Clientas;

            await HttpContext.InsertarParametrosPaginacion(queryable);
            return await queryable
                .OrderBy(f => f.Nombre)
                .Paginar(paginacion)
                .ProjectTo<ClientasDTO>(mapper.ConfigurationProvider).ToListAsync();
        }

        [HttpGet("{id}", Name="ObtenerPorID")]
        [OutputCache(Tags = [cacheTag])]
        public async Task<ActionResult<ClientasDTO>> Get(int id)
        {
            var clientas = await context.Clientas
               .ProjectTo<ClientasDTO>(mapper.ConfigurationProvider)
               .FirstOrDefaultAsync(e => e.id == id);

            if (clientas is null)
            {
                return NotFound();
            }

            return clientas;
        }

        [HttpPost]
        public async Task<IActionResult> Post([FromBody] ClientasCreacionDTO clientasCreacionDTO)
        {
            var clientas = mapper.Map<Clientas>(clientasCreacionDTO);
            context.Add(clientas);
            await context.SaveChangesAsync();
            return CreatedAtRoute("", new { id = clientas.id, }, clientas);
        }
    }
}
