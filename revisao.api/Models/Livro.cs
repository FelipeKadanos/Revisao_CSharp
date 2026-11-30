using System;
namespace revisao.api.Models;

public class Livro {
    public int Id { get; set; } // O AppDataContext faz autoincrement do Id
    public string Nome { get; set; } = string.Empty;
    public string Autor { get; set; } = string.Empty;
    public DateTime CriadoEm { get; set; } = DateTime.Now;
}
