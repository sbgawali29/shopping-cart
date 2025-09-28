
import '../styles/Cart.scss';

const Cart = ({ cart }) => {
    console.log(cart);
    let cartItems = cart;
const totalProducts = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = 30; // flat shipping for example
  const total = subtotal + shipping;



  return (
    // <div className="cart">
    //   <div className="cart__items">
    //     <h2>Shopping Cart</h2>
    //     {cart.map((item, index) => (
    //       <div className="cart__item" key={index}>
    //         <img src={item.image} alt={item.title} />
    //         <div className="cart__details">
    //           <h3>{item.title}</h3>
    //           <div className="cart__qty">
    //             {/* <button>-</button> */}
    //             <span>{item.qty}</span>
    //             {/* <button>+</button> */}
    //           </div>
    //           <p>${item.price} each</p>
    //           <p>Total:${(item.price * item.qty).toFixed(2)}</p>
    //         </div>
    //       </div>
    //     ))}
    //   </div>

    //   <div className="cart__summary">
    //     <h2>Order Summary</h2>
    //     <p>Items: {totalItems}</p>
    //     <p>Shipping: ${shipping}</p>
    //     <p>Total: ${(totalAmount + shipping).toFixed(2)}</p>
    //     {/* <button className="checkout-btn">Go to checkout</button> */}
    //   </div>
    // </div>
    <div className="cart-details">
      {/* Item List */}
      <div className="cart-items">
        <h2>Item List</h2>
        {cartItems.map((item, index) => (
          <div className="cart-item" key={index}>
            <img src={item.image} alt={item.title} />
            <div className="item-info">
              <h4>{item.title}</h4>
              <p>
                {item.qty} × ${item.price}
              </p>
            </div>
            <div className="item-actions">
              <button>-</button>
              <span>{item.qty}</span>
              <button>+</button>
            </div>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="order-summary">
        <h2>Order Summary</h2>
        <div className="summary-row">
          <span>Products ({totalProducts})</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Shipping</span>
          <span>${shipping}</span>
        </div>
        <div className="summary-row total">
          <span>Total amount</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <button className="checkout-btn">Go to checkout</button>
      </div>
    </div>
  );
};



export default Cart;
