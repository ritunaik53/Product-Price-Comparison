import "./product.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <h3>{product.title}</h3>
      <p>{product.source}</p>
      <p>₹{product.price}</p>

      <a href={product.productUrl} target="_blank" rel="noreferrer">
        <button>View Product</button>
      </a>
    </div>
  );
};

export default ProductCard;
