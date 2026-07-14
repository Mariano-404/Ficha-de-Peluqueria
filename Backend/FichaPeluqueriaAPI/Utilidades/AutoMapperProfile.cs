using AutoMapper;
using FichaPeluqueriaAPI.DTOs;
using FichaPeluqueriaAPI.Entidades;

namespace FichaPeluqueriaAPI.Utilidades
{
    public class AutoMapperProfile: Profile
    {
        public AutoMapperProfile()
        {
            configurarMapeoClientas();
            configurarMapeoTrabajos();
            configurarMapeoMateriales();
            configurarMapeoTrabajoMateriales();
        }

        private void configurarMapeoClientas()
        {
            CreateMap<ClientasCreacionDTO, Clientas>();
            CreateMap<Clientas, ClientasDTO>();

        }
        private void configurarMapeoTrabajos()
        {
            CreateMap<TrabajoCreacionDTO, Trabajo>();
            CreateMap<Clientas, ClientasDTO>();
        }

        private void configurarMapeoMateriales()
        {
            CreateMap<MaterialesCreacionDTO, Materiales>();
            CreateMap<Materiales, MaterialesDTO>();
        }

        private void configurarMapeoTrabajoMateriales()
        {

            CreateMap<TrabajoCreacionDTO, TrabajoMaterial>()
                .ForMember(dest => dest.Id, opt => opt.Ignore());

            CreateMap<TrabajoMaterial, TrabajoMaterialDTO>()
                .ForMember(c => c.Nom_trabajo, opt => opt.MapFrom(scr => scr.Trabajos.Nom_Trabajo))
            .ForMember(f => f.Fecha, opt => opt.MapFrom(scr => scr.Trabajos.Fecha))
            .ForMember(m => m.Nom_Material, opt => opt.MapFrom(scr => scr.Materiales.Nom_material));

        }
    }
}
