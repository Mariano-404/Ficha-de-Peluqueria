using System.ComponentModel.DataAnnotations;

namespace FichaPeluqueriaAPI.Entidades
{
    public class Materiales
    {
        public int id { get; set; }
        [Required(ErrorMessage = "El campo {0} es requerido")]
        public required string Nom_material { get; set; }
    }
}
