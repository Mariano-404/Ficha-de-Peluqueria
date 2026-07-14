using AutoMapper;
using FichaPeluqueriaAPI.DTOs;
using FichaPeluqueriaAPI.Entidades;
using FichaPeluqueriaAPI.Utilidades;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.OutputCaching;
using Microsoft.EntityFrameworkCore;
using AutoMapper.QueryableExtensions;

namespace FichaPeluqueriaAPI.Controllers
{
    [Route("api/trabajomaterial")]
    [ApiController]
    public class TrabajoMaterialController: ControllerBase
    {
        private readonly IOutputCacheStore outputCache;
        private readonly AplicationDBContext context;
        private readonly IMapper mapper;

        public TrabajoMaterialController(IOutputCacheStore outputCache, AplicationDBContext context, IMapper mapper)
        {
            this.outputCache = outputCache;
            this.context = context;
            this.mapper = mapper;
        }
        [HttpGet("ObtenerTrabajosPorClienta/{clientaId:int}")]
        public async Task<List<TrabajoConMaterialesDTO>> GetPorClienta(int clientaId)
        {
            return await context.TrabajosMateriales
                .Where(tm => tm.ClientasId == clientaId)
                .Include(tm => tm.Trabajos)
                .Include(tm => tm.Materiales)
                .GroupBy(tm => new
                {
                    tm.Trabajos.id,
                    tm.Trabajos.Nom_Trabajo,
                    tm.Trabajos.Fecha
                })
                .Select(g => new TrabajoConMaterialesDTO
                {
                    Id = g.Key.id,
                    Nom_Trabajo = g.Key.Nom_Trabajo,
                    Fecha = g.Key.Fecha,
                    Materiales = g
                        .Select(x => x.Materiales.Nom_material)
                        .Distinct()
                        .ToList()
                })
                .OrderBy(x => x.Fecha)
                .ToListAsync();
        }

        [HttpGet("ObtenerTrabajosFuturos")]
        public async Task<List<TrabajoConMaterialesDTO>> GetTrabajosFuturos()
        {
            var fechaDesde = new DateTime(2026, 1, 1);

            return await context.TrabajosMateriales
                .Where(tm => tm.Trabajos.Fecha >= fechaDesde)
                .Include(tm => tm.Trabajos)
                .Include(tm => tm.Materiales)
                .Include(tm => tm.Clientas)
                .GroupBy(tm => new
                {
                    tm.Trabajos.id,
                    tm.Trabajos.Nom_Trabajo,
                    tm.Trabajos.Fecha,
                    tm.Clientas.Nombre,
                })
                .Select(g => new TrabajoConMaterialesDTO
                {
                    Id = g.Key.id,
                    Nom_Trabajo = g.Key.Nom_Trabajo,
                    Fecha = g.Key.Fecha,
                    Nombre = g.Key.Nombre,
                    Materiales = g
                        .Select(x => x.Materiales.Nom_material)
                        .Distinct()
                        .ToList()
                })
                .OrderBy(x => x.Fecha)
                .ToListAsync();
        }

        [HttpGet("ObtenerTrabajosFiltrados")]
        public async Task<List<TrabajoConMaterialesDTO>> GetTrabajosFiltrados(int? clientaId, int? anio, int? meses)
        {
            var fechas = new DateTime(2026, 1, 1);

            var query = context.TrabajosMateriales
                .Include(tm => tm.Trabajos)
                .Include(tm => tm.Clientas)
                .Include(tm => tm.Materiales)
                .Where(tm => tm.Trabajos.Fecha >= fechas)
                .AsQueryable();

            if (clientaId.HasValue)
                query = query.Where(tm => tm.ClientasId == clientaId.Value);

            if (meses.HasValue)
                query = query.Where(tm => tm.Trabajos.Fecha.Month == meses.Value);

            if (anio.HasValue)
                query = query.Where(tm => tm.Trabajos.Fecha.Year == anio.Value);

            return await query
                .GroupBy(tm => new
                {
                    tm.Trabajos.id,
                    tm.Trabajos.Nom_Trabajo,
                    tm.Trabajos.Fecha,
                    tm.Clientas.Nombre,
                })
                .Select(g => new TrabajoConMaterialesDTO
                {
                    Id = g.Key.id,
                    Nom_Trabajo = g.Key.Nom_Trabajo,
                    Fecha = g.Key.Fecha,
                    Nombre = g.Key.Nombre,
                    Materiales = g.Select(x => x.Materiales.Nom_material)
                                  .Distinct()
                                 .ToList()

                })
                .OrderBy(x => x.Fecha)
                .ToListAsync();  

        }





        [HttpPost("GuardarMaterialesMultiples")]
        public async Task<IActionResult> RegistrarMultiplesMateriales(
     [FromBody] TrabajoMaterialCreacionDTO dto)
        {
            if (dto.MaterialesId == null || dto.MaterialesId.Count == 0)
            {
                return BadRequest("Al menos agrega un material");
            }

            var materiales = dto.MaterialesId.Select(materialId => new TrabajoMaterial
            {
                ClientasId = dto.ClientasId,
                TrabajosId = dto.TrabajosId,
                MaterialesId = materialId
            }).ToList();

            context.TrabajosMateriales.AddRange(materiales);
            await context.SaveChangesAsync();

            return Ok(materiales);
        }




    }
}

