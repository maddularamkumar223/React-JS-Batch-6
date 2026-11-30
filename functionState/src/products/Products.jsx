import React from "react";
import DisplayProduct from "../compoents/DisplayProduct";

const Products = ({ updateCart }) => {
  let productsData = [
    {
      id: 1,
      productName: "Mobile",
      price: 30000,
    },
    {
      id: 2,
      productName: "Shirt",
      price: 3000,
    },
    {
      id: 3,
      productName: "Ear phones",
      price: 4000,
    },
  ];
  return (
    <section>
      {productsData.map((product) => {
        return <DisplayProduct product={product} updateCart={updateCart} />;
      })}
    </section>
  );
};

export default Products;
