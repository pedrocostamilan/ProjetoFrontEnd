import { Link } from "react-router-dom";

function Favoritos({ favoritos, toggleFavorito }) {
  
  if (favoritos.length === 0) {
    return (
      <div>
        <h2>Meus Favoritos</h2>
        <p>Nenhum favorito ainda.</p>
        <Link to="/">Voltar para a loja</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Meus Favoritos</h2>
      <ul>
        {favoritos.map((prod) => (
          <li key={prod.id}>
            <strong>{prod.title}</strong> - R$ {prod.price}
            <br />
            <button onClick={() => toggleFavorito(prod)}>
              Remover
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Favoritos;