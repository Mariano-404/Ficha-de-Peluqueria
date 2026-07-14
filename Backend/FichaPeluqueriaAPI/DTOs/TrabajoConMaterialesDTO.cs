namespace FichaPeluqueriaAPI.DTOs
{
    public class TrabajoConMaterialesDTO
    {
        public int Id { get; set; }
        public string Nom_Trabajo { get; set; } = null!;
        public DateTime Fecha { get; set; }

        public string Nombre { get; set; } = null!;
        public List<string> Materiales { get; set; } = new();
    }
}
