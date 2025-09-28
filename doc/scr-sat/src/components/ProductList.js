import ProductCard from "./ProductCard";

const ProductList = ({ products, addToCart }) => {
    return (
        <div className="product-grid">
            {products.map((p) => (
                <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
            ))}
        </div>
    );
};

export default ProductList;
