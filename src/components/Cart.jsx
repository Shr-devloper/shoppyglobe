import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "./CartItem";

export default function Cart() {
  const items = useSelector(state => state.cart.items);

  if (items.length === 0) {
    return (
      <div>
        <h2>Your cart is empty</h2>
        <Link to="/">Go To Shopping</Link>
      </div>
    );
  }
  

  return (
    <div>
      <h2>Your Cart</h2>

      {items.map(item => (
        <CartItem key={item.id} item={item} />
      ))}

      <Link to="/checkout">
        <button>Proceed to Checkout</button>
      </Link>
    </div>
  );
}
