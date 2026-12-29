import React from "react";
import { Link } from "react-router-dom";

const Men = () => {
  let menProducts = [
    {
      id: 1,
      name: "Shirt",
      price: 1000,
      rating: 5,
    },
    {
      id: 2,
      name: "Jeans",
      price: 2000,
      rating: 4,
    },
    {
      id: 3,
      name: "Jacket",
      price: 5000,
      rating: 5,
    },
  ];
  return (
    <div>
      {menProducts.map((product) => {
        return (
          <aside>
            <p>Name: {product.name}</p>
            <p>Price: {product.price}</p>
            <p>Rating: {product.rating}</p>
            <button>Add to Cart</button>
            <Link to={`/singleProduct/${product.id}`} state={product}>
              View Details
            </Link>
          </aside>
        );
      })}
    </div>
  );
};

export default Men;
