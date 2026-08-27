using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Leo_cafe_site.Models;
using Microsoft.EntityFrameworkCore;

namespace Leo_cafe_site.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

        public DbSet<Produto> Produtos { get; set; }
        public DbSet<Categoria> Categorias { get; set; }
    }
}