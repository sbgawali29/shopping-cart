const ProductCart = ({ cart }) => {
  if (cart.length === 0) return <p>Your cart is empty 🛒</p>;

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="cart">
      <h2>Cart</h2>
      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <span>{item.title}</span> x{item.qty} — ${item.price * item.qty}
        </div>
      ))}
      <h3>Total: ${total}</h3>
    </div>
  );
};

export default ProductCart;