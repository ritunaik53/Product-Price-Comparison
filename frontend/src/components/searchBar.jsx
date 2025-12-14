import { useState } from "react";
import './search.css';
const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  return (
    <div className="search-bar">
      <input
        placeholder="Search product (e.g. iPhone 15)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={() => onSearch(query)}>Search</button>
    </div>
  );
};

export default SearchBar;
