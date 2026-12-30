import { useContext, useEffect, useState } from "react";
import InputField from "../componets/InputField";
import { productContext } from "../Utilities";

const AddProducts = () => {
  let [productDetails, setProductDetails] = useState({
    productName: "",
    productPrice: "",
    productRating: "",
  });

  let { addProduct, status, message, handleStatusAndMessage } =
    useContext(productContext);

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
    addProduct(productDetails);
    setProductDetails({
      productName: "",
      productPrice: "",
      productRating: "",
    });
  };

  useEffect(() => {
    if (status === 201) {
      alert(message);
      handleStatusAndMessage();
    }
  }, [status]);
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
