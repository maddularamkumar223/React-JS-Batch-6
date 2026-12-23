import React, { useEffect, useState } from "react";

const UseEffectHook = () => {
  let [count, setCount] = useState(0);
  let [value, setValue] = useState(false);
  let [productsData, setProducts] = useState([]);
  let products = async () => {
    let response = await fetch("https://fakestoreapi.com/products");
    let responseData = await response.json();
    console.log(responseData);
    setProducts(responseData);
  };
  //   useEffect(() => {
  //     console.log("hello");
  //     return () => {
  //       alert("I am a leaving");
  //     };
  //   }, [value]);

  useEffect(() => {
    products();
  }, []);
  console.log(productsData);
  return (
    <div>
      <h1>count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Add</button>
      <button onClick={() => setValue(!value)}>Change Value</button>

      <article>
        {productsData.map((valueData) => {
          console.log(valueData);
          return (
            <aside>
              <p>Title : {valueData.title}</p>
              <p>Description : {valueData.description}</p>
              <p>Price : {valueData.price}</p>
            </aside>
          );
        })}
      </article>
    </div>
  );
};

export default UseEffectHook;
