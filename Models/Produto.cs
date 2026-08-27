using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Leo_cafe_site.Models
{
    public class Produto
    {
        public int Id { get; set; }
        public string Nome { get; set; } = string.Empty;
        public string Descricao { get; set; } = string.Empty;
        public decimal Preco { get; set; }
        public string Tipo { get; set; } = string.Empty; // Ex: "Café", "Acessório"
        public string ImagemUrl { get; set; } = string.Empty;
        public bool Disponivel { get; set; } = true;
    }
}