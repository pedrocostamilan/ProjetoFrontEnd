import { Link } from "react-router-dom";

function Sobre() {
  return (
    <div className="container">
      <h2>Sobre o Projeto</h2>
      
      <div className="detail-container" style={{ textAlign: 'left' }}>
        <p>
          Este projeto foi desenvolvido em <strong>React</strong>. 
          O objetivo é simular uma loja virtual simples (SPA - Single Page Application) 
          consumindo dados reais de uma API pública.
        </p>

        <h3>🛠️ Programas Utilizados</h3>
        <ul>
          <li><strong>React</strong> (Hooks: useState, useEffect)</li>
          <li><strong>React Router Dom</strong> (Navegação entre páginas)</li>
          <li><strong>CSS</strong> (Estilização das páginas e cards de produtos)</li>
          <li><strong>Fake Store API</strong> (Dados dos produtos)</li>
        </ul>

        <h3>📌 Funcionalidades</h3>
        <ul>
          <li>Listagem de produtos em um menu</li>
          <li>Página de detalhes de cada produto</li>
          <li>Sistema de Favoritos - (Adicionar/Remover)</li>
          <li>Tratamento de erros e carregamento</li>
        </ul>

        <div style={{ marginTop: "30px", textAlign: "center" }}>
          <Link to="/">
            <button className="btn-details">Voltar para a Loja</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Sobre;