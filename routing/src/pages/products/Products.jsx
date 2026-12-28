import React from "react";
import { Link, Outlet } from "react-router-dom";

const Products = () => {
  return (
    <div>
      <Link to="/products">Men</Link>
      <Link to="/products/women">Women</Link>
      <Link to="/products/kids">Kids</Link>
      <Outlet />
    </div>
  );
};

export default Products;
