using System.ComponentModel.DataAnnotations;

namespace FichaPeluqueriaAPI.DTOs
{
    public class TrabajoDTO
    {
        public int id { get; set; }  
        public required string Nom_Trabajo { get; set; }
        public DateTime Fecha { get; set; }
    }
}
