import React from "react";
import Cart from "../components/Cart";

const CartPage = ({ cart }) => (
  <div>
    <h1>Your Cart</h1>
    <Cart cart={cart} />
  </div>
);

export default CartPage;
