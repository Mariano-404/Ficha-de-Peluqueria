using System.ComponentModel.DataAnnotations;

namespace FichaPeluqueriaAPI.DTOs
{
    public class ClientasCreacionDTO
    {
        [Required(ErrorMessage = "El campo {0} es requerido")]
        [StringLength(20, ErrorMessage = "El campo {0} debe tener {1} o menos")]
        public required string Nombre { get; set; }
        [Required(ErrorMessage = "El campo {0} es requerido")]
        [StringLength(20, ErrorMessage = "El campo {0} debe tener {1} o menos")]
        public required string Apellido { get; set; }
    }
}
