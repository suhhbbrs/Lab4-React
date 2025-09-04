import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./pages/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Shop from "./pages/Shop/Shop.jsx";
import AllProducts from "./pages/Shop/sections/AllProducts.jsx";
import Mens from "./pages/Shop/sections/Mens.jsx";
import Womens from "./pages/Shop/sections/Womens.jsx";
import ProductInfo from "./pages/ProductInfo";

export default function App() {
  return (
    <div style={{ fontFamily: "sans-serif", padding: 16 }}>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route path="/shop" element={<Shop />}>
          <Route index element={<AllProducts />} />
          <Route path="mens" element={<Mens />} />
          <Route path="womens" element={<Womens />} />
        </Route>
        <Route path="/products/:id" element={<ProductInfo />} />
      </Routes>
    </div>
  );
}
