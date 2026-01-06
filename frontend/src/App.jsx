import { useState } from "react";
import Home from "./components/home";
import SearchBar from "./components/searchBar";

const API_BASE =
  "https://product-price-comparison-production.up.railway.app/api";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    setLoading(true);
    try {
      const res = await fetch(
        `${API_BASE}/search?query=${encodeURIComponent(query)}`
      );
      const data = await res.json();
      setProducts(data.results || []);
    } catch (err) {
      console.error("Search failed:", err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Price Comparison</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <p>Loading...</p>}

      {!loading && products.length === 0 && (
        <p>No products found</p>
      )}

      {products.length > 0 && <Home products={products} />}
    </div>
  );
}

export default App;
