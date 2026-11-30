import React from 'react';
import ListarLivro from './components/livro/ListarLivro';
import CadastrarLivro from './components/livro/CadastrarLivro';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';


function App() {
  return (
    <BrowserRouter>
      <div className="App min-vh-100 bg-body-tertiary">
        {/* Classes do Bootstrap organizam o menu e permitem a quebra em telas pequenas. */}
        <nav className="bg-primary text-white" aria-label="Menu principal">
          <div className="container d-flex flex-wrap align-items-center justify-content-between gap-3 py-3">
            <span className="fs-5 fw-semibold">Minha biblioteca</span>
            <ul className="list-unstyled d-flex flex-wrap gap-2 mb-0">
              <li>
                <Link to="/" className="btn btn-sm btn-outline-light">Livros</Link>
              </li>
              <li>
                <Link to="/livro/cadastro" className="btn btn-sm btn-light">+ Novo livro</Link>
              </li>
            </ul>
          </div>
        </nav>
        <main className="container py-4 py-md-5">
          <Routes>
            <Route path="/" element={<ListarLivro />} />
            <Route path="/livro/cadastro" element={<CadastrarLivro />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;