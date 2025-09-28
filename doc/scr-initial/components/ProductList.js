import React from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ products, addToCart }) => {
    const handleAddToCart = (item) => {
        console.log("Added to cart:", item);
    };

    return (
        <div className="product-grid">
            {products.map((p) => (
                <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
            ))}
        </div>
    );
};

export default ProductList;
