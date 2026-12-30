import { useLocation } from "react-router-dom";

const SingleProduct = () => {
  let { state } = useLocation();
  return (
    <div>
      <h1>Product Name: {state.productName}</h1>
      <h1>Product Price: {state.productPrice}</h1>
      <h1>Product Rating: {state.productRating}</h1>
      <button>Edit</button>
    </div>
  );
};

export default SingleProduct;
