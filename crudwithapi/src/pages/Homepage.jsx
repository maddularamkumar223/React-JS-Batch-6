import { useContext, useEffect } from "react";
import { productContext } from "../Utilities";
import { Link } from "react-router-dom";

const Homepage = () => {
  let { fetchProducts, products, deleteProduct, status } =
    useContext(productContext);
  useEffect(() => {
    fetchProducts();
  }, []);
  useEffect(() => {
    if (status === 200) {
      fetchProducts();
    }
  }, [status]);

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
            <Link to="/addProducts" state={value}>
              Edit
            </Link>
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
