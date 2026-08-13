import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { Product } from '../../types/TypeProduct';
import products from '../../data/products';
import './DetalheProduto.css';

// Define as props recebidas pelo componente
type DetalheProdutoProps = {
  onAddToCart: (produto: Product) => void;
};

// Página de detalhe: mostra as informações de um único produto
function DetalheProduto({
  onAddToCart,
}: DetalheProdutoProps) {
  // Pega o "id" que está na URL
  const { id } = useParams();

  // Permite navegar entre as páginas
  const navigate = useNavigate();

  // Procura o produto correspondente na lista
  const produto = products.find(
    (item) => item.id === Number(id)
  );

  // Atalho ESC para voltar para a Home
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (
        event.key === 'Escape' ||
        event.key === 'Esc'
      ) {
        event.preventDefault();
        navigate('/');
      }
    }

    document.addEventListener(
      'keydown',
      handleEscape
    );

    return () => {
      document.removeEventListener(
        'keydown',
        handleEscape
      );
    };
  }, [navigate]);

  // Caso o produto não exista
  if (!produto) {
    return (
      <div className="pagina-detalhe">

        <button
          className="botao-voltar-header"
          onClick={() => navigate('/')}
        >
          ← Voltar
        </button>

        <p>Produto não encontrado.</p>

      </div>
    );
  }

  return (
    <div className="pagina-detalhe">

      {/* Imagem do produto */}
      <div className="imagem-detalhe">
        <img
          src={produto.image}
          alt={produto.name}
        />
      </div>

      {/* Informações do produto */}
      <div className="informacoes-detalhe">

        <p className="categoria-detalhe">
          {produto.category}
        </p>

        <h1>{produto.name}</h1>

        <p className="preco-detalhe">
          R$ {produto.price.toFixed(2)}
        </p>

        <p className="descricao-detalhe">
          Produto de excelente qualidade para
          complementar seu estilo.
        </p>

        {/* Adicionar ao carrinho */}
        <button
          className="botao-detalhe"
          onClick={() => onAddToCart(produto)}
        >
          Adicionar ao carrinho
        </button>

      </div>

    </div>
  );
}

export default DetalheProduto;