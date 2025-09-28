import ProductList from '../components/ProductList';

const Home = ({ products, addToCart }) => (
  <div>
    <h1>Products</h1>
    <ProductList products={products} addToCart={addToCart} />
  </div>
);

export default Home;
