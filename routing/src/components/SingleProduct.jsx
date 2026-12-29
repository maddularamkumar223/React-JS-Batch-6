import React from "react";
import { useLocation, useParams } from "react-router-dom";

const SingleProduct = () => {
  let { id } = useParams();
  let { state } = useLocation();
  console.log(state);

  return (
    <div>
      <p>Id: {id}</p>
      <p>Name: {state.name}</p>
      <p>Price: {state.price}</p>
      <p>Rating: {state.rating}</p>
    </div>
  );
};

export default SingleProduct;
