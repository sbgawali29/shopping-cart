
import '../styles/Cart.scss';

const Cart = ({ cart }) => {
    console.log(cart);
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalAmount = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping = 30;

  return (
    <div className="cart">
      <div className="cart__items">
        <h2>Shopping Cart</h2>
        {cart.map((item, index) => (
          <div className="cart__item" key={index}>
            <img src={item.image} alt={item.title} />
            <div className="cart__details">
              <h2>{item.title}</h2>
              <div className="cart__quantity">
                {/* <button>-</button> */}
                <span>{item.qty}</span>
                {/* <button>+</button> */}
              </div>
              <p>${item.price} each</p>
              <p>Total:${(item.price * item.qty).toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="cart__summary">
        <h2>Order Summary</h2>
        <p>Items: {totalItems}</p>
        <p>Shipping: ${shipping}</p>
        <p>Total: ${(totalAmount + shipping).toFixed(2)}</p>
        {/* <button className="checkout-btn">Go to checkout</button> */}
      </div>
    </div>
  );
};



export default Cart;
