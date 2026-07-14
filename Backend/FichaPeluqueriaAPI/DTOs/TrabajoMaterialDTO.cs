namespace FichaPeluqueriaAPI.DTOs
{
    public class TrabajoMaterialDTO
    {
        public int Id { get; set; }
        public int ClientasId { get; set; }
        public int TrabajosId { get; set; }
        public List<int> MaterialesId { get; set; } = new();

        public string Nom_trabajo { get; set; } = null!;
        public DateTime Fecha{ get; set; } 
        public string Nom_Material { get; set; } = null!;

    }
}
