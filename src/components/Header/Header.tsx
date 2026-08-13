import { Link, useLocation } from 'react-router-dom';
import './Header.css';

// Define as props do componente
type HeaderProps = {
  cartCount: number;
};

function Header({ cartCount }: HeaderProps) {
  const location = useLocation();

  // Mostra o botão voltar somente na página de produto
  const estaNoProduto =
    location.pathname.startsWith('/produto/');

  return (
    <header className="cabecalho">

      <div className="lado-esquerdo">

        {estaNoProduto && (
          <Link
            to="/"
            className="botao-voltar-header"
          >
            ← Voltar
          </Link>
        )}

        <Link
          to="/"
          className="logo"
        >
          Home
        </Link>

      </div>

      <Link
        to="/carrinho"
        className="link-carrinho"
      >
        <span className="icone-carrinho">
          🛒
        </span>

        <span>
          Carrinho ({cartCount})
        </span>
      </Link>

    </header>
  );
}

export default Header;