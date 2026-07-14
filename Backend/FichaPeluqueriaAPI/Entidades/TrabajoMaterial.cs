namespace FichaPeluqueriaAPI.Entidades
{
    public class TrabajoMaterial
    {
        public int Id { get; set; }
        public int ClientasId { get; set; }
        public Clientas Clientas { get; set; } = null!;
        public int TrabajosId { get; set; }
        public Trabajo Trabajos { get; set; } = null!;
        public int MaterialesId { get; set; }
        public Materiales Materiales { get; set; } = null!;
    }
}
