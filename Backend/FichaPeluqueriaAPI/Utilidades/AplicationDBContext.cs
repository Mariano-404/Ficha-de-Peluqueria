using FichaPeluqueriaAPI.Entidades;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace FichaPeluqueriaAPI.Utilidades
{
    public class AplicationDBContext: IdentityDbContext
    {
        public AplicationDBContext(DbContextOptions options) : base(options)
        {
        }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<TrabajoMaterial>().HasKey(x => x.Id);
        }

        public DbSet<Clientas> Clientas { get; set; }
        public DbSet<Trabajo> Trabajos { get; set; }
        public DbSet<Materiales> Materiales { get; set; }
        public DbSet<TrabajoMaterial> TrabajosMateriales { get;set; }
    }
}
