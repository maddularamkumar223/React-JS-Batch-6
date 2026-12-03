import React from "react";
import Style from "./clothes.module.css";

const Clothes = () => {
  let clothData = [
    {
      name: "Shirt",
      color: "white",
      price: 2500,
      quantity: 10,
    },
    {
      name: "Jeans",
      color: "blue",
      price: 3000,
      quantity: 4,
    },
    {
      name: "Tshirt",
      color: "Black and White",
      price: 1000,
      quantity: 5,
    },
  ];
  return (
    <section className="container">
      {clothData.map((cloth) => {
        return (
          <article className="productContainer">
            <h3>Name: {cloth.name}</h3>
            <p>Color: {cloth.color}</p>
            <p>Price: {cloth.price}</p>
            <p>Quantity: {cloth.quantity}</p>
            <button>Add To Cart</button>
          </article>
        );
      })}
    </section>
  );
};

export default Clothes;
