import React, { useState } from "react";

const Form = () => {
  //   let [email, setEmail] = useState("");
  //   let [password, setPassword] = useState("");

  let [details, setDetails] = useState({
    email: "",
    password: "",
    mobile: "",
  });

  //   let handleEmail = (e) => {
  //     setEmail(e.target.value);
  //   };
  //   let handlePassword = (e) => {
  //     // console.log(e.target.password);
  //     setPassword(e.target.value);
  //   };
  let handleSubmit = (e) => {
    e.preventDefault();
    console.log(details);
  };
  let handleChange = (e) => {
    console.log(e);
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <aside>
          <label htmlFor="">Email</label>
          <input
            type="text"
            value={details.email}
            onChange={handleChange}
            name="email"
          />
        </aside>
        <aside>
          <label htmlFor="">Password</label>
          <input
            type="text"
            value={details.password}
            onChange={handleChange}
            name="password"
          />
        </aside>
        <aside>
          <label htmlFor=""> Mobile</label>
          <input
            type="text"
            value={details.mobile}
            onChange={handleChange}
            name="mobile"
          />
        </aside>
        <aside>
          <button>Submit</button>
        </aside>
      </form>
    </div>
  );
};

export default Form;
