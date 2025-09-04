import React from "react";
import { NavLink } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  padding: "8px 12px",
  textDecoration: "none",
  borderRadius: "12px",
  fontWeight: 600,
  border: "1px solid #ddd",
  marginRight: "8px",
  background: isActive ? "#f0f0f0" : "white"
});

export default function Navbar() {
  return (
    <nav style={{ marginBottom: 24 }}>
      <NavLink to="/" style={linkStyle} end>Home</NavLink>
      <NavLink to="/about" style={linkStyle}>About</NavLink>
      <NavLink to="/shop" style={linkStyle}>Shop</NavLink>
    </nav>
  );
}
