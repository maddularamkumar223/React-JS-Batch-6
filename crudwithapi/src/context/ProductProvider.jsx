import { useState } from "react";
import { BASE_URL, productContext } from "../Utilities";

const ProductProvider = ({ children }) => {
  let [details, setDetails] = useState({
    status: null,
    message: null,
    products: null,
  });

  let { status, message, products } = details;
  let addProduct = async (productData) => {
    try {
      let response = await fetch(`${BASE_URL}/products`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(productData),
      });

      setDetails({
        ...details,
        status: response.status,
        message: "Product Added",
      });
    } catch (error) {
      console.log(error);
    }
  };

  let handleStatusAndMessage = () => {
    setDetails({ ...details, status: null, message: null });
  };
  let deleteProduct = async (id) => {
    try {
      let response = await fetch(`${BASE_URL}/products/${id}`, {
        method: "DELETE",
      });

      setDetails({
        ...details,
        status: response.status,
        message: "Product Deleted",
      });
    } catch (error) {
      console.log(error);
    }
  };

  let fetchProducts = async () => {
    try {
      let response = await fetch(`${BASE_URL}/products`);
      let responseData = await response.json();
      setDetails({
        ...details,
        products: responseData,
        status: response.status,
      });
    } catch (error) {
      console.log(error);
    }
  };

  let updateProduct = async (data,id) => {
    try {
      let response = await fetch(`${BASE_URL}/products/${id}`, {
        method: "PUT",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(data),
      });

      setDetails({
        ...details,
        status: response.status,
        message: "Product Updated",
      });
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <productContext.Provider
      value={{
        addProduct,
        status,
        message,
        products,
        deleteProduct,
        handleStatusAndMessage,
        fetchProducts,
        updateProduct
      }}
    >
      {children}
    </productContext.Provider>
  );
};

export default ProductProvider;
