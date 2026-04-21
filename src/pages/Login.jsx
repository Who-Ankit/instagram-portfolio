import React, { useState } from "react";

function Login({ onLogin }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (user && pass) {
      onLogin();
    } else {
      alert("Enter username & password");
    }
  }

  return (
    <div className="login">
      <h1>Instagram</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Username"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />
        <button>Log In</button>
      </form>
    </div>
  );
}

export default Login;
