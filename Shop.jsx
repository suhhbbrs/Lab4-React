import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { Link } from "react-router-dom";


function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleCategorySelect = (category) => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/category/${encodeURIComponent(category)}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setProducts([]);
        setLoading(false);
      });
  };

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar */}
      <Sidebar onSelectCategory={handleCategorySelect} />

      {/* Products */}
      <div style={{ flex: 1, padding: "10px" }}>
        <h2>Products</h2>

        {loading && <p>Loading...</p>}
        {!loading && products.length === 0 && <p>No products found.</p>}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "15px" }}>
          {products.map((p) => (
            <div key={p.id} style={{ border: "1px solid gray", padding: "10px" }}>
              <img src={p.thumbnail} alt={p.title} width="100%" />
              <h4>{p.title}</h4>
              <p>${p.price}</p>
              <Link to={`/products/${p.id}`}>View Details</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Shop;
