import React, { useEffect, useState } from "react";

function Sidebar({ onSelectCategory }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  return (
    <div style={{ width: "200px", borderRight: "1px solid gray", padding: "10px" }}>
      <h3>Categories</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {categories.map((cat, index) => (
          <li
            key={index}
            style={{ cursor: "pointer", margin: "8px 0", color: "blue" }}
            onClick={() => onSelectCategory(cat.slug)}
          >
            {cat.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
