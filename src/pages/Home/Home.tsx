import { useState } from 'react';
import type { Product } from '../../types/TypeProduct.ts';
import products from '../../data/products';
import ProductCard from '../../components/ProductCard/ProductCard';
import './Home.css';

// Define as props recebidas pelo componente
type HomeProps = {
  onAddToCart: (produto: Product) => void;
};

function Home({ onAddToCart }: HomeProps) {
  // Guarda o texto digitado na busca
  const [busca, setBusca] = useState('');

  // Guarda a categoria selecionada
  const [categoria, setCategoria] = useState('todas');

  // Monta a lista de categorias únicas
  const categorias = [
    'todas',
    ...new Set(
      products.map((produto) => produto.category)
    ),
  ];

  // Filtra os produtos
  const produtosFiltrados = products.filter((produto) => {
    const nomeCombina = produto.name
      .toLowerCase()
      .includes(busca.toLowerCase());

    const categoriaCombina =
      categoria === 'todas' ||
      produto.category === categoria;

    return nomeCombina && categoriaCombina;
  });

  return (
    <main className="pagina-inicial">

      {/* Título da página */}
      <h1>Nossos Produtos</h1>

      {/* Campo de busca */}
      <div className="campo-busca">
        <span className="icone-busca">⌕</span>

        <input
          type="text"
          placeholder="Buscar produto..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      {/* Filtros de categoria */}
      <div className="filtros-categoria">

        {categorias.map((cat) => (
          <button
            key={cat}
            className={
              categoria === cat
                ? 'filtro-categoria ativo'
                : 'filtro-categoria'
            }
            onClick={() => setCategoria(cat)}
          >
            {cat === 'todas' ? 'Todos' : cat}
          </button>
        ))}

      </div>

      {/* Lista de produtos */}
      <div className="lista-produtos">

        {produtosFiltrados.map((produto) => (
          <ProductCard
            key={produto.id}
            produto={produto}
            onAddToCart={onAddToCart}
          />
        ))}

        {/* Caso nenhum produto seja encontrado */}
        {produtosFiltrados.length === 0 && (
          <p>Nenhum produto encontrado.</p>
        )}

      </div>

    </main>
  );
}

export default Home;