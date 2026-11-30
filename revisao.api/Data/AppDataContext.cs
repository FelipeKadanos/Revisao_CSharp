using System;
using Microsoft.EntityFrameworkCore;
namespace revisao.api.Models;

public class AppDataContext : DbContext {
    public DbSet<Livro> Livros { get; set; } // Criando uma tabela.

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder) {
        optionsBuilder.UseSqlite("Data Source=livros.db"); // Configurando nome do banco de dados.
    }
}
