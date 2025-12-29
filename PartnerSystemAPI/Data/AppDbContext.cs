using Microsoft.EntityFrameworkCore;
using PartnerSystemAPI.Models;

namespace PartnerSystemAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Partner> Partners => Set<Partner>();
        public DbSet<Software> Software => Set<Software>();
    }
}