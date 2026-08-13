import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import type { Product } from './types/TypeProduct';

import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import DetalheProduto from './pages/DetalheProduto/DetalheProduto';
import Carrinho from './pages/Carrinho/Carrinho';

type CartItem = Product & {
  quantity: number;
};

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const salvo = localStorage.getItem('carrinho');

    return salvo ? JSON.parse(salvo) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      'carrinho',
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  function addToCart(product: Product) {
    setCartItems((items) => {
      const productInCart = items.find(
        (item) => item.id === product.id
      );

      if (productInCart) {
        return items.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...items,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  }

  function removerDoCarrinho(productId: number) {
    setCartItems((items) =>
      items.filter(
        (item) => item.id !== productId
      )
    );
  }

  function atualizarQuantidade(
    productId: number,
    newQuantity: number
  ) {
    if (newQuantity < 1) {
      return;
    }

    setCartItems((items) =>
      items.map((item) =>
        item.id === productId
          ? {
              ...item,
              quantity: newQuantity,
            }
          : item
      )
    );
  }

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>

      <Header cartCount={cartCount} />

      <main>
        <Routes>

          <Route
            path="/"
            element={
              <Home
                onAddToCart={addToCart}
              />
            }
          />

          <Route
            path="/produto/:id"
            element={
              <DetalheProduto
                onAddToCart={addToCart}
              />
            }
          />

          <Route
            path="/carrinho"
            element={
              <Carrinho
                cartItems={cartItems}
                onRemove={removerDoCarrinho}
                onUpdateQuantity={
                  atualizarQuantidade
                }
              />
            }
          />

        </Routes>
      </main>

    </BrowserRouter>
  );
}

export default App;