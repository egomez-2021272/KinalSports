using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace AuthService.Persistence.Data
{
    public class ApplicationDbContextFactory : IDesignTimeDbContextFactory<ApplicationDbContext>
    {
        public ApplicationDbContext CreateDbContext(string[] args)
        {
            var optionsBuilder = new DbContextOptionsBuilder<ApplicationDbContext>();

            // Usa tu cadena de conexión real aquí
            optionsBuilder.UseNpgsql("Host=localhost;Port=5435;Database=kinal_sports;Username=IN6AM;Password=Admin!");

            return new ApplicationDbContext(optionsBuilder.Options);
        }
    }
}
