import React, { useContext, useEffect } from "react";
import { productContext } from "../Utilities";
import { Link } from "react-router-dom";

const Homepage = () => {
  let { fetchProducts, products, deleteProduct } = useContext(productContext);
  console.log(products);
  useEffect(() => {
    fetchProducts();
  }, []);

  {
    products === null && <h1>Loading....</h1>;
  }
  return (
    <div>
      {products?.map((value) => {
        return (
          <article>
            <p>Product Name: {value.productName}</p>
            <p>Product Price: {value.productPrice}</p>
            <p>Product Rating: {value.productRating}</p>
            <button>Add To Cart</button>
            <button
              onClick={() => {
                deleteProduct(value.id);
                fetchProducts();
              }}
            >
              Delete Product
            </button>
            <Link to="/singleProduct" state={value}>
              View Details
            </Link>
          </article>
        );
      })}
    </div>
  );
};

export default Homepage;
