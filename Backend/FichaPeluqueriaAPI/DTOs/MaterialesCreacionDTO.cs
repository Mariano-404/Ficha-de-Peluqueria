using System.ComponentModel.DataAnnotations;

namespace FichaPeluqueriaAPI.DTOs
{
    public class MaterialesCreacionDTO
    {
        [Required(ErrorMessage = "El campo {0} es requerido")]
        public required string Nom_material { get; set; }
    }
}
