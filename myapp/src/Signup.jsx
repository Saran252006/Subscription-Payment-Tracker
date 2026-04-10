import React, { useState } from "react";

function Signup({ setIsLoggedIn, setPage }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {

    if(email.trim()==="" || password.trim()===""){
      alert("Please fill all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailRegex.test(email)){
      alert("Enter valid email");
      return;
    }

    if(password.length < 6){
      alert("Password must be at least 6 characters");
      return;
    }

    // 🔥 Save user
    const user = { email, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup successful!");

    // Auto login
    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn","true");

  };

  return (

    <div className="login-page">
      <div className="login-card">

        <h2>Create Account</h2>

        <div className="input-group">
          <span>📧</span>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <span>🔒</span>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />
        </div>

        <button onClick={handleSignup}>
          Sign Up
        </button>

        <p onClick={()=>setPage("login")} style={{cursor:"pointer"}}>
          Already have an account? Login
        </p>

      </div>
    </div>

  );
}

export default Signup;