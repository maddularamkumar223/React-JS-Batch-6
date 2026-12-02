import { useState } from "react";

const Auth = () => {
  let [login, setLogin] = useState(false);

  let updateLogin = () => {
    if (login) {
      return "Welcome User";
    } else {
      return "First Login";
    }
  };
  return (
    // <div>
    //   <button onClick={() => setLogin(true)}>Login</button>
    //   <button onClick={() => setLogin(false)}>Logout</button>
    //   {login ? <p>Welcome To Dashboard</p> : <p>Login To See Your Dashboard</p>}
    // </div>
    <div>
      <button onClick={() => setLogin(!login)}>
        {login ? "Logout" : "Login"}
      </button>
      <p>{login ? "Welcome To Dashboard" : "Login To See Your Dashboard"}</p>

      <article>{updateLogin()}</article>

      <aside>{login && "Hello Come again"}</aside>
    </div>
  );
};

export default Auth;
