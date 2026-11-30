import { useEffect, useState } from "react";
import { Livro } from "../../models/Livro";
import axios from "axios";
import { Link } from "react-router-dom";

function ListarLivros() {

  const [livros, setLivros] = useState<Livro[]>([]);

  useEffect(() => {
    listarLivrosAPI();
  }, [])

  async function listarLivrosAPI() {
    try {
      const resposta = await axios.get<Livro[]>("http://localhost:5000/api/livro/listar");
      setLivros(resposta.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function deletarLivroAPI(id: number) {
    try {
      const resposta = await axios.delete(`http://localhost:5000/api/livro/deletar/${id}/`);
      listarLivrosAPI();
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <section>
      <h1 className="h2 mb-4">Livros cadastrados</h1>
      {/* A tabela pode rolar na horizontal em telas pequenas. */}
      <div className="table-responsive rounded shadow-sm">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Nome</th>
              <th>Autor</th>
              <th>Criado em</th>
              <th colSpan={2}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {livros.map((livro) => (
              <tr key={livro.id}>
                <td>{livro.id}</td>
                <td>{livro.nome}</td>
                <td>{livro.autor}</td>
                <td>{livro.criadoEm}</td>
                <td>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => deletarLivroAPI(livro.id!)}>
                    Excluir
                  </button>
                </td>
                <td>
                  <Link className="btn btn-sm btn-outline-primary" to={`/livro/alterar/${livro.id}`}>Alterar</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default ListarLivros;