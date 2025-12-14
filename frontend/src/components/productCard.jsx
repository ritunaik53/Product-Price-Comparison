import './product.css';

const ProductCard = ({ product}) => {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>{product.site}</p>
      <p>₹{product.price}</p>
      <button>Track Price</button>
    </div>
  );
};

export default ProductCard;
