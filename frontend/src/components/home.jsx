import { useState } from "react";
import SearchBar from "./searchBar";
import ProductList from "./productList";

const Home = () => {
  const [products, setProducts] = useState([]);

  const handleSearch = (query) => {
    setProducts([
      { name: query, site: "Amazon", price: 79999 },
      { name: query, site: "Flipkart", price: 78499 }
    ]);
  };

  return (
    <>
      <SearchBar onSearch={handleSearch} />
      <ProductList products={products} />
    </>
  );
};

export default Home;
