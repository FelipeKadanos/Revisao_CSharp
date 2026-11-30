import { useState } from "react";
import { Livro } from "../../models/Livro";
import axios from "axios";

function CadastrarLivro() {

  const [nome, setNome] = useState("");
  const [autor, setAutor] = useState("");

  // Tambem da pra fazer assim, fica ate mais enxuto:
  /* function enviarLivroAPI(e: any) {
    e.preventDefault();

    const livro: Livro = {
      nome,
      autor
    }

    try {
      const resposta = axios.post("http://localhost:5000/api/livro/cadastrar", livro);
    } catch (error) {
      console.log(error);
    }
  } */

  function submeterLivroAPI(e: any) {
    e.preventDefault();
    enviarLivroAPI();
  }

  async function enviarLivroAPI() {
    const livro: Livro = {
      nome,
      autor
    }

    try {
      const resposta = await axios.post("http://localhost:5000/api/livro/cadastrar", livro);
      console.log(resposta.data);
    } catch (error) {
      console.log(error);
    }
  }
  
  return (
    <section className="card border-0 shadow-sm col-md-8 col-lg-6 mx-auto p-4">
      {/* O formulario fica centralizado em telas maiores. */}
      <h1 className="h3 mb-4">Cadastrar livro</h1>

      <form onSubmit={submeterLivroAPI}>

        <div className="mb-3">
          <label htmlFor="nome" className="form-label">Nome do livro</label>
          <input id="nome" className="form-control" type="text" onChange={(e) => setNome(e.target.value)} required />
        </div>

        <div className="mb-4">
          <label htmlFor="autor" className="form-label">Autor</label>
          <input id="autor" className="form-control" type="text" onChange={(e) => setAutor(e.target.value)} required />
        </div>

        <button type="submit" className="btn btn-primary">Cadastrar</button>
      </form>
    </section>
  )
}

export default CadastrarLivro;