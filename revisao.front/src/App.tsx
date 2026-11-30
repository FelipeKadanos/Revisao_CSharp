import React from 'react';
import ListarLivro from './components/livro/ListarLivro';
import CadastrarLivro from './components/livro/CadastrarLivro';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';


function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <nav>
          <ul>
            <li>
              <Link to="/">Lista de Produtos</Link>
            </li>
            <li>
              <Link to="/livro/cadastro">Cadastro de Produto</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<ListarLivro />} />
          <Route path="/livro/cadastro" element={<CadastrarLivro />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;