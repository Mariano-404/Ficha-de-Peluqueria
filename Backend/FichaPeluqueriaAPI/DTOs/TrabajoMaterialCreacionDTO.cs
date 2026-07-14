namespace FichaPeluqueriaAPI.DTOs
{
    public class TrabajoMaterialCreacionDTO
    {
        public int ClientasId { get; set; }
        public int TrabajosId { get; set; }
        public List<int> MaterialesId { get; set; } = new();

        
    }
}
