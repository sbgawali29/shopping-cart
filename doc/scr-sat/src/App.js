
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import CartPage from './pages/CartPage';
import { useProducts } from './hooks/useProducts';
import { useCart } from './hooks/useCart';
import NotFound from './pages/NotFound';
import { Routes, Route } from 'react-router-dom';

import './styles/Header.scss';
function App() {
  const { data, loading, error } = useProducts();
  const { cart, addToCart } = useCart();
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