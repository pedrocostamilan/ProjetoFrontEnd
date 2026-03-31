import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Produto from "./pages/Produto";
import Favoritos from "./pages/Favoritos";
import Sobre from "./pages/Sobre";
import "./App.css";

function App() {
  const [favoritos, setFavoritos] = useState([]);
  const toggleFavorito = (produto) => {   //adiciona ou remove favoritos
    const jaEhFavorito = favoritos.some((fav) => fav.id === produto.id); //verifica se já está na lista

    if (jaEhFavorito) {
      setFavoritos(favoritos.filter((fav) => fav.id !== produto.id)); //filtra os favoritos mantendo apenas os que NÃO são esse id
      alert("Removido dos favoritos!");
    } else {
      setFavoritos([...favoritos, produto]); //se não existe adiciona e retorna uma mensagem usando alert
      alert("Adicionado aos favoritos!");
    }
  };

  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Loja</Link> | 
        <Link to="/favorites"> Favoritos ({favoritos.length}) </Link>|
        <Link to="/sobre"> Sobre </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home toggleFavorito={toggleFavorito} />} />
        <Route path="/product/:id" element={<Produto toggleFavorito={toggleFavorito} />} />
        <Route path="/favorites" element={<Favoritos favoritos={favoritos} toggleFavorito={toggleFavorito} />} />
        <Route path="/sobre" element={<Sobre />} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;

