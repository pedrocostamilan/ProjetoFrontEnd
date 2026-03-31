import { useState, useEffect } from "react";

export default function Produtos () {
    const [produtos, setProdutos] = useState([]);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(response => response.json())
            .then(data => setProdutos(data));
    }, []);

    return (
        <div>
            <h2>Catálogo de Produtos</h2>
            <ul>
                {produtos.map((p) => (
                   <li key={p.id}>{p.title}</li>
                ))}
            </ul>
        </div>
    );
}