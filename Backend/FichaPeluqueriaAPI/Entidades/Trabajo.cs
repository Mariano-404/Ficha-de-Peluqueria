using System.ComponentModel.DataAnnotations;

namespace FichaPeluqueriaAPI.Entidades
{
    public class Trabajo
    {
        public int id {  get; set; }
        [Required(ErrorMessage = "El campo {0} es requerido")]
        [StringLength(20, ErrorMessage = "El campo {0} debe tener {1} o menos")]
        public required string Nom_Trabajo {  get; set; }
        [Required(ErrorMessage = "El campo {0} es requerido")]
        public DateTime Fecha { get; set; }
    } 
}
