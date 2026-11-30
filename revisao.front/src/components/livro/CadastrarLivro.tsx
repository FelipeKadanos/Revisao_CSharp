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
    <div>
      <h2>Cadastrar Livro</h2>

      <form onSubmit={submeterLivroAPI}>

        <div>
          <label htmlFor="nome">Nome:</label>
          <input type="text" onChange={(e) => setNome(e.target.value)} required />
        </div>

        <div>
          <label htmlFor="autor">Autor:</label>
          <input type="text" onChange={(e) => setAutor(e.target.value)} required />
        </div>

        <button type="submit">Cadastrar</button>
      </form>
    </div>
  )
}

export default CadastrarLivro;