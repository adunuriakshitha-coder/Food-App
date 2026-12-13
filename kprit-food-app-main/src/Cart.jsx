import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "./CartSlice";

function Cart() {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="cart-container">
      <h1>🛒 My Cart Details</h1>
      {cartItems.length === 0 && <h2>Your Cart is Empty!</h2>}
      {cartItems.map((item) => (
        <div className="cart-item" key={item.name}>
          <img src={item.image} alt={item.name} width="150" />
          <h3>Product Name: {item.name}</h3>
          <h3>Price: ₹{item.price}</h3>
          <h3>Quantity: {item.quantity}</h3>
          <h3>Total Price: ₹{item.price * item.quantity}</h3>
          <button onClick={() => dispatch(removeFromCart(item.name))}>Remove</button>
        </div>
      ))}
    </div>
  );
}

export default Cart;