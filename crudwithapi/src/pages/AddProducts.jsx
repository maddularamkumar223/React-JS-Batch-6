import { useContext, useEffect, useState } from "react";
import InputField from "../componets/InputField";
import { productContext } from "../Utilities";
import { useLocation } from "react-router-dom";

const AddProducts = () => {
  let [productDetails, setProductDetails] = useState({
    productName: "",
    productPrice: "",
    productRating: "",
  });

  let { state } = useLocation();

  let { addProduct, status, message, handleStatusAndMessage, updateProduct } =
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
    if (state) {
      updateProduct(productDetails, state.id);
    } else {
      addProduct(productDetails);
    }
    setProductDetails({
      productName: "",
      productPrice: "",
      productRating: "",
    });
  };

  useEffect(() => {
    if (status === 201 || status === 200) {
      alert(message);
      handleStatusAndMessage();
    }
  }, [status]);

  useEffect(() => {
    if (state !== null) {
      setProductDetails({
        productName: state.productName,
        productPrice: state.productPrice,
        productRating: state.productRating,
      });
    }
  }, [state]);
  return (
    <form onSubmit={handleSubmit}>
      {formData.map((value) => {
        return (
          <InputField
            name={value.name}
            handleChange={handleChange}
            placeHolder={value.placeholder}
            label={value.label}
            value={value.value}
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
