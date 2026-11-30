import { useEffect, useState } from "react";
import { Livro } from "../../models/Livro";
import axios from "axios";
import { useParams } from "react-router-dom";

function AlterarLivro() {
    const [nome, setNome] = useState("");
    const [autor, setAutor] = useState("");
    const { id } = useParams();

    useEffect(() => {
        buscarLivroIdAPI(Number(id));
    }, [])

    async function buscarLivroIdAPI(id: number) {
        try {
            const resposta = await axios.get<Livro>(`http://localhost:5000/api/livro/buscar/${id}`);
            setNome(resposta.data.nome);
            setAutor(resposta.data.autor);
        } catch (error) {
            console.log(error);
        }
    }

    function submeterLivro(e: any) {
        e.preventDefault();
        enviarLivroAPI();
    }

    async function enviarLivroAPI() {
        const livro: Livro = {
            nome,
            autor
        }

        try {
            const resposta = await axios.put(`http://localhost:5000/api/livro/alterar/${id}`, livro);
            console.log(resposta.data);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <section className="card border-0 shadow-sm col-md-8 col-lg-6 mx-auto p-4">
            <form onSubmit={submeterLivro}>
                <h1 className="h3 mb-4">Alterar livro</h1>
                <div className="mb-3">
                    <label htmlFor="nome" className="form-label">Nome do livro</label>
                    <input id="nome" className="form-control" type="text" value={nome} onChange={(e) => setNome(e.target.value)} required />
                </div>
                <div className="mb-4">
                    <label htmlFor="autor" className="form-label">Autor</label>
                    <input id="autor" className="form-control" type="text" value={autor} onChange={(e) => setAutor(e.target.value)} required />
                </div>
                <button type="submit" className="btn btn-primary">Salvar</button>
            </form>
        </section>
    );
}

export default AlterarLivro;