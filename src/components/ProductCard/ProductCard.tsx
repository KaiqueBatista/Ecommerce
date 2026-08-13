import type { Product } from '../../types/TypeProduct';
import { Link } from 'react-router-dom';
import './ProductCard.css';

// Define as props recebidas pelo componente
type ProductCardProps = {
  produto: Product;
  onAddToCart: (produto: Product) => void;
};

// Componente que representa um único cartão de produto
function ProductCard({
  produto,
  onAddToCart,
}: ProductCardProps) {
  return (
    <div className="card-produto">

      {/* Imagem e nome levam para a página de detalhes */}
      <Link to={`/produto/${produto.id}`}>
        <img
          src={produto.image}
          alt={produto.name}
        />

        <h2>{produto.name}</h2>
      </Link>

      <p>{produto.category}</p>

      <p>
        R$ {produto.price.toFixed(2)}
      </p>

      <button
        onClick={() => onAddToCart(produto)}
      >
        Adicionar ao carrinho
      </button>

    </div>
  );
}

export default ProductCard;