import type { Product } from '../types/TypeProduct.ts';

const products: Product[] = [
  {
    id: 1,
    name: 'Camiseta Básica',
    price: 59.90,
    image: '/camisa.jpg',
    category: 'Roupas',
  },
  {
    id: 2,
    name: 'Tênis Esportivo',
    price: 199.90,
    image: '/tenis.jpg',
    category: 'Calçados',
  },
  {
    id: 3,
    name: 'Boné Casual',
    price: 39.90,
    image: '/bone.jpg',
    category: 'Acessórios',
  },
  {
    id: 4,
    name: 'Mochila',
    price: 129.90,
    image: '/mochila.jpg',
    category: 'Acessórios',
  },
];

export default products;