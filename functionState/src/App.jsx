import { useState } from "react";
import Navbar from "./compoents/Navbar";
import Counter from "./counter/Counter";
import Products from "./products/Products";

const App = () => {
  let [cart, setCart] = useState([]);
  console.log(cart);

  let updateCart = (productData) => setCart([...cart, productData]);
  return (
    <div>
      {/* <Counter /> */}
      <Navbar cart={cart} />
      <hr />
      <Products updateCart={updateCart} />
    </div>
  );
};

export default App;
