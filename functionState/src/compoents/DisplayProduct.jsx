const DisplayProduct = ({ product, updateCart }) => {
  let { productName, price } = product;
  return (
    <>
      <aside>
        <p>Product Name : {productName}</p>
        <p>Product Price: {price}</p>
        <p>Product Quantity: 1</p>
        <button onClick={() => updateCart(product)}>Add To Cart</button>
      </aside>
      <hr />
    </>
  );
};

export default DisplayProduct;
