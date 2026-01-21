import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [passowrd, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Clicked Submit");
    console.log("Email: ", email);
    console.log("Password: ", passowrd);
  };
  return (
    <div>
      <h1>Login</h1>
      <div>
        <form onSubmit={handleSubmit}>
          <fieldset>
            <legend>Login Form:</legend>
            <label htmlFor="email">Email Address:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <br />
            <br />
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              name="passowrd"
              value={passowrd}
              onChange={(e) => setPassword(e.target.value)}
            />
          </fieldset>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
