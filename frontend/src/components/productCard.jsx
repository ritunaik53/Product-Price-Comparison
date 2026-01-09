import { useState } from "react";
import "./product.css";

const API_BASE = "http://localhost:5000/api";

const ProductCard = ({ product }) => {
  const [showAlertForm, setShowAlertForm] = useState(false);
  const [email, setEmail] = useState("");
  const [targetPrice, setTargetPrice] = useState("");
  const [status, setStatus] = useState("");

  const handleSetAlert = async () => {
    if (!email || !targetPrice) {
      setStatus("❌ Please enter email and target price");
      return;
    }

    if (!product._id) {
      setStatus("⚠️ Alert available after caching");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/alerts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product._id,
          email,
          targetPrice: Number(targetPrice),
        }),
      });

      if (!res.ok) throw new Error("Failed");

      setStatus("✅ Alert set successfully!");
      setEmail("");
      setTargetPrice("");
    } catch (err) {
      console.error(err);
      setStatus("❌ Failed to set alert");
    }
  };

  return (
    <div className="product-card">
      <h3>{product.title}</h3>

      <p className="product-source">{product.source}</p>

      <p className="price">
        {typeof product.price === "number"
          ? `₹${product.price.toLocaleString()}`
          : "Price unavailable"}
      </p>

      <a href={product.productUrl} target="_blank" rel="noreferrer">
        <button>View Product</button>
      </a>

      <button
        style={{ marginTop: "10px" }}
        onClick={() => {
          setShowAlertForm(!showAlertForm);
          setStatus("");
        }}
      >
        Track Price
      </button>

      {/* 🔽 ALERT FORM — hidden until Track Price */}
      {showAlertForm && (
        <div style={{ marginTop: "12px" }}>
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%", marginBottom: "8px" }}
          />

          <input
            type="number"
            placeholder="Target price (₹)"
            value={targetPrice}
            onChange={(e) => setTargetPrice(e.target.value)}
            style={{ width: "100%", marginBottom: "8px" }}
          />

          {/* ✅ THIS BUTTON WAS MISSING */}
          <button onClick={handleSetAlert}>
            Set Alert
          </button>

          {status && (
            <p style={{ marginTop: "6px", fontSize: "0.85rem" }}>
              {status}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductCard;



/*import { useState } from "react";
import "./product.css";

const API_BASE = "http://localhost:5000/api";
// (later you can switch to localhost if needed)

const ProductCard = ({ product }) => {
  const [showAlertForm, setShowAlertForm] = useState(false);
  const [email, setEmail] = useState("");
  const [targetPrice, setTargetPrice] = useState("");
  const [status, setStatus] = useState("");

  const handleSetAlert = async () => {
    if (!email || !targetPrice) {
      setStatus("Please enter email and target price");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/alerts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product._id,
          email,
          targetPrice: Number(targetPrice),
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to create alert");
      }

      setStatus("✅ Alert set successfully!");
      setEmail("");
      setTargetPrice("");
    } catch (err) {
      console.error(err);
      setStatus("❌ Failed to set alert");
    }
  };

  return (
    <div className="product-card">
      <h3>{product.title}</h3>

      <p className="product-source">{product.source}</p>

      <p className="price">
        {typeof product.price === "number"
          ? `₹${product.price.toLocaleString()}`
          : "Price unavailable"}
      </p>

      <a href={product.productUrl} target="_blank" rel="noreferrer">
        <button>View Product</button>
      </a>

      <button
        style={{ marginTop: "10px" }}
        onClick={() => setShowAlertForm(!showAlertForm)}
      >
        Track Price
      </button>

      {showAlertForm && (
        <div style={{ marginTop: "12px" }}>
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%", marginBottom: "8px" }}
          />

          <input
            type="number"
            placeholder="Target price (₹)"
            value={targetPrice}
            onChange={(e) => setTargetPrice(e.target.value)}
            style={{ width: "100%", marginBottom: "8px" }}
          />

          <button onClick={handleSetAlert}>Set Alert</button>

          {status && (
            <p style={{ marginTop: "6px", fontSize: "0.85rem" }}>
              {status}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductCard;*/


/*import "./product.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <h3>{product.title}</h3>

      <p className="product-source">{product.source}</p>

      <p className="price">
  {typeof product.price === "number"
    ? `₹${product.price.toLocaleString()}`
    : "Price unavailable"}
</p>


      <a
        href={product.productUrl}
        target="_blank"
        rel="noreferrer"
      >
        <button>View Product</button>
      </a>
    </div>
  );
};

export default ProductCard;*/
