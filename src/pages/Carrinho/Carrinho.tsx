import type { Product } from '../../types/TypeProduct';
import './Carrinho.css';

// Produto dentro do carrinho
type CartItem = Product & {
  quantity: number;
};

// Define as props recebidas pelo componente
type CarrinhoProps = {
  cartItems: CartItem[];
  onRemove: (id: number) => void;
  onUpdateQuantity: (
    id: number,
    quantidade: number
  ) => void;
};

// Página do carrinho
function Carrinho({
  cartItems,
  onRemove,
  onUpdateQuantity,
}: CarrinhoProps) {
  // Soma o total do carrinho
  const total = cartItems.reduce(
    (soma, item) =>
      soma + item.price * item.quantity,
    0
  );

  // Carrinho vazio
  if (cartItems.length === 0) {
    return (
      <div className="pagina-carrinho vazio">
        <h1>Meu Carrinho</h1>

        <p>Seu carrinho está vazio.</p>
      </div>
    );
  }

  return (
    <div className="pagina-carrinho">

      {/* Título */}
      <div className="cabecalho-carrinho">
        <div>
          <h1>Meu Carrinho</h1>

          <p>
            {cartItems.length}{' '}
            {cartItems.length === 1
              ? 'produto'
              : 'produtos'}
          </p>
        </div>
      </div>

      {/* Lista de produtos */}
      <div className="lista-carrinho">

        {cartItems.map((item) => (
          <div
            key={item.id}
            className="item-carrinho"
          >
            <img
              src={item.image}
              alt={item.name}
            />

            <div className="informacoes-item">
              <h2>{item.name}</h2>

              <p className="categoria-item">
                {item.category}
              </p>

              <p className="preco-item">
                R$ {item.price.toFixed(2)}
              </p>
            </div>

            {/* Quantidade */}
            <div className="quantidade-item">

              <label
                htmlFor={`quantidade-${item.id}`}
              >
                Quantidade
              </label>

              <input
                id={`quantidade-${item.id}`}
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) =>
                  onUpdateQuantity(
                    item.id,
                    Number(e.target.value)
                  )
                }
              />

            </div>

            {/* Remover */}
            <button
              className="botao-remover"
              onClick={() =>
                onRemove(item.id)
              }
            >
              Remover
            </button>

            {/* Subtotal */}
            <p className="subtotal-item">
              R${' '}
              {(item.price * item.quantity).toFixed(2)}
            </p>

          </div>
        ))}

      </div>

      {/* Resumo do carrinho */}
      <div className="resumo-carrinho">

        <span>Total</span>

        <strong>
          R$ {total.toFixed(2)}
        </strong>

      </div>

    </div>
  );
}

export default Carrinho;