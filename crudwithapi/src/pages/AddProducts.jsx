import React, { useState } from "react";
import InputField from "../componets/InputField";

const AddProducts = () => {
  let [productDetails, setProductDetails] = useState({
    productName: "",
    productPrice: "",
    productRating: "",
  });

  let { productName, productRating, productPrice } = productDetails;
  let formData = [
    {
      label: "Product Name",
      placeholder: "Enter Your Product Name",
      name: "productName",
      value: productName,
    },
    {
      label: "Product Price",
      placeholder: "Enter Your Product Price",
      name: "productPrice",
      value: productPrice,
    },
    {
      label: "Product Rating",
      placeholder: "Enter Your Product Rating",
      name: "productRating",
      value: productRating,
    },
  ];

  let handleChange = (e) => {
    let { name, value } = e.target;
    setProductDetails({ ...productDetails, [name]: value });
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    console.log(productDetails);
    setProductDetails({
      productName: "",
      productPrice: "",
      productRating: "",
    });
  };
  return (
    <form onSubmit={handleSubmit}>
      {formData.map((value) => {
        return (
          <InputField
            name={value.name}
            handleChange={handleChange}
            placeHolder={value.placeholder}
            label={value.label}
          />
        );
      })}
      <aside>
        <button>Submit</button>
      </aside>
    </form>
  );
};

export default AddProducts;
