import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setSearch } from "../redux/cartSlice";

export default function Header() {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();


  return (
    <>
    <header className="header">
      <h2>ShoppyGlobe</h2>

      <input
        type="text"
        placeholder="Search products..."
        onChange={e => dispatch(setSearch(e.target.value))}
      />

      <nav>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({cartItems.length})</Link>
      </nav>
    </header>
    </>
  );
}
