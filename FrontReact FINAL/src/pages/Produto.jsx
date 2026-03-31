import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function Produto({ toggleFavorito }) {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduto(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <h3>Carregando detalhes...</h3>;
  if (!produto) return <h3>Produto não encontrado.</h3>;

  return (
    <div>
      <h2>{produto.title}</h2>
      <img 
        src={produto.image} 
        alt={produto.title} 
        style={{ maxWidth: "200px", display: "block", margin: "0 auto" }} 
      />
      <p>{produto.description}</p>
      <h3>Preço: R$ {produto.price}</h3>
      
      <button onClick={() => toggleFavorito(produto)}>
        Adicionar/Remover dos Favoritos
      </button>
    </div>
  );
}

export default Produto;