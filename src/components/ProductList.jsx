import Header from "./Header";
import ProductItem from "./ProductItem";
import { useFetchProducts } from "../hooks/useFetchProducts";
import { useSelector } from "react-redux";

export default function ProductList() {
  const { products, error } = useFetchProducts();
  const search = useSelector(state => state.cart.search);

  const filteredProducts = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  if (error) return <p>{error}</p>;

  return (
    
    <>
      <Header />
      <div className="product-grid">
        {filteredProducts.map(product => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
