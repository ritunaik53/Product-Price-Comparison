import ProductCard from "./productCard";
import './product.css';
const ProductList = ({ products }) => {
  return (
    <div className="product-grid">
      {products.map((p, i) => (
        <ProductCard key={i} product={p} />
      ))}
    </div>
  );
};

export default ProductList;
