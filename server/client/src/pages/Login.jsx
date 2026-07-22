import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";





function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
const loginUser = async (e) => {
  e.preventDefault();

  console.log("Email:", email);
  console.log("Password:", password);
try {
  const res = await API.post("/auth/login", {
    email,
    password,
  });

  console.log("Login Response:", res.data);

  localStorage.setItem("token", res.data.token);

  console.log("Navigating to products...");

  navigate("/products");

} catch (err) {
  console.log(err);
  console.log(err.response?.data);
  alert(err.response?.data?.message || "Login Failed");
}
};


  return (
    <div>
      <h1 style={{ color: "red" }}>THIS IS MY LOGIN PAGE</h1>
        <p>Testing React</p>
      <form onSubmit={loginUser}>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;