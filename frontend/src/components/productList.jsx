import ProductCard from "./productCard";
import "./product.css";

const ProductList = ({ products }) => {
  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard
          key={p._id || p.productUrl}
          product={p}
        />
      ))}
    </div>
  );
};

export default ProductList;
