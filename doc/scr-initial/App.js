
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import CartPage from './pages/CartPage';
import { useProducts } from './hooks/useProducts';
import NotFound from './pages/NotFound';
import { Routes, Route } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import './styles/Header.scss';
function App() {

  const [cart, setCart] = useState([]);
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const { data, loading, error } = useProducts();
  if (loading) return <p>Loading...</p>;
  if (error) return <NotFound />;

  return (
    <>
      <Header cart={cart} />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home products={data} addToCart={addToCart} />} />
          <Route path="/cart" element={<CartPage cart={cart} />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
export default App;