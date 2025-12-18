import { useEffect, useState } from "react";
import Home from './components/home';
import SearchBar from "./components/searchBar";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/products")   // ✅ proxy handles localhost:5000
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Price Comparison</h1>

      {products.length === 0 ? (
        <div>
          <SearchBar />
          <p>No products found</p>
        </div>

      ) : (
        <div> 
          <Home />
        </div>
      )}
    </div>
  );
}

export default App;