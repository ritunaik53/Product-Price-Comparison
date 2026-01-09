import { useState } from "react";
import Home from "./components/home";
import SearchBar from "./components/searchBar";
import "./App.css";

const API_BASE = "http://localhost:5000/api";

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
    <div className="app-container">
      <h1 className="app-title">ShopWise</h1>
      

      <SearchBar onSearch={handleSearch} />

      {loading && <p className="status-text">Loading...</p>}

      {!loading && products.length === 0 && (
        <p className="status-text">No products found</p>
      )}

      {products.length > 0 && <Home products={products} />}
    </div>
  );
}

export default App;
