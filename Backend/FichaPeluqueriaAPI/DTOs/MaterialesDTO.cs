using System.ComponentModel.DataAnnotations;

namespace FichaPeluqueriaAPI.DTOs
{
    public class MaterialesDTO
    {
        public int id { get; set; }
        public required string Nom_material { get; set; }
    }
}
