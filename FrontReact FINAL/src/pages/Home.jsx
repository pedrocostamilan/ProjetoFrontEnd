import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

//recebe toggleFavorito pelos props
function Home({ toggleFavorito }) {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) throw new Error("Erro na resposta da API");
        return res.json();
      })
      .then((data) => {
        setProdutos(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erro:", error)
        setErro("Erro ao carregar os dados.");
        setLoading(false);
      });
  }, []);

  if (loading) return <h3>Carregando produtos...</h3>;
  if (erro) return <h3>{erro}</h3>;

  return (
    <div>
      <h2>Vitrine de Produtos</h2>
    
      <div className="product-grid">
        {produtos.map((produto) => (
          <div key={produto.id} className="product-card">
            <img 
              src={produto.image} 
              alt={produto.title} 
              className="product-img" 
            />
            <h4>{produto.title}</h4>
            <p>R$ {produto.price}</p>
            
            <div>
                <Link to={`/product/${produto.id}`}>
                    <button>Ver Detalhes</button>
                </Link>

                <button onClick={() => toggleFavorito(produto)}>
                    ❤️ Favoritar
                </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;