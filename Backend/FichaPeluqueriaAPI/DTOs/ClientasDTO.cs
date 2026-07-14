using System.ComponentModel.DataAnnotations;

namespace FichaPeluqueriaAPI.DTOs
{
    public class ClientasDTO
    {
        public int id { get; set; }
        public required string Nombre { get; set; }
        public required string Apellido { get; set; }
    }
}
