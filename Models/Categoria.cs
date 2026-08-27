using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Leo_cafe_site.Models
{
    public class Categoria
    {
        public int Id { get; set; }
        public string Nome { get; set; } = string.Empty;
        public string Icone { get; set; } = string.Empty;
        public bool Ativa { get; set; } = true;
    }
}