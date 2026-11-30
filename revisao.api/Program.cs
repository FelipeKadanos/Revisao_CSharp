using Microsoft.AspNetCore.Mvc; // Permite usar o [FromServices].
using revisao.api.Models;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDataContext>(); // Adicionando o contexto do banco de dados para conseguirmos utilizar sempre que necessario.
// Politicas de CORS (Cross-Origin Resource Sharing) para conseguirmos acessar a API no front-end.
builder.Services.AddCors(options => {
    options.AddPolicy("AcessoTotal", policy =>{
        policy
        .AllowAnyOrigin()
        .AllowAnyMethod()
        .AllowAnyHeader();
    });
});
var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<AppDataContext>();
    context.Database.EnsureCreated();
}

app.MapGet("/", () => "Revisão de C#!");

app.MapGet("/api/livro/listar", ([FromServices] AppDataContext ctx) => {
    return Results.Ok(ctx.Livros.ToList());
});

app.MapGet("/api/livro/buscar/{id}", ([FromServices] AppDataContext ctx, [FromRoute] int id) => {

    Livro? livro = ctx.Livros.Find(id); // Livro tem ? pois pode ser vazio.

    if (livro is null) { // ou: if (livro == null)
        return Results.NotFound("Livro não encontrado!");
    }
    
    return Results.Ok(livro);
});

app.MapPost("/api/livro/cadastrar", ([FromServices] AppDataContext ctx, [FromBody] Livro livro) => {
    ctx.Livros.Add(livro);
    ctx.SaveChanges();
    return Results.Created($"/api/livro/buscar/{livro.Id}", livro);
});

app.MapDelete("/api/livro/deletar/{id}", ([FromServices] AppDataContext ctx, [FromRoute] int id) => {

    Livro? livro = ctx.Livros.Find(id); // Livro tem ? pois pode ser vazio.

    if (livro is null) { // ou: if (livro == null)
        return Results.NotFound("Livro não encontrado!");
    }
    
    ctx.Livros.Remove(livro); // Passar o objeto encontrado e não o id.
    ctx.SaveChanges(); // SEMPRE LEMBRAR DE SALVAR AS ALTERAÇÕES NO BANCO DEPOIS DE DELETAR OU FAZER QUALQUER ALTERAÇÃO.
    return Results.Ok(livro);
});

app.MapPut("/api/livro/alterar/{id}", ([FromServices] AppDataContext ctx, [FromRoute] int id, [FromBody] Livro livroAlterado) => {

    Livro? livro = ctx.Livros.Find(id); // Livro tem ? pois pode ser vazio.

    if (livro is null) { // ou: if (livro == null)
        return Results.NotFound("Livro não encontrado!");
    }
    
    livro.Nome = livroAlterado.Nome;
    livro.Autor = livroAlterado.Autor;
    
    ctx.Livros.Update(livro);
    ctx.SaveChanges();
    return Results.Ok(livro);
});

app.UseCors("AcessoTotal"); // Aplicando a politica de CORS para toda a aplicação.
app.Run();
