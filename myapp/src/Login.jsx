import React, { useState } from "react";

function Login({ setIsLoggedIn, setPage }) {

const [username,setUsername] = useState("");
const [password,setPassword] = useState("");
const [error,setError] = useState(""); // 🔥 NEW

const handleLogin = () => {

setError(""); // reset error

if(username.trim()==="" || password.trim()===""){
setError("Please enter both email and password");
return;
}

// 🔥 Email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailRegex.test(username)){
setError("Enter a valid email address");
return;
}

// 🔥 Password validation
if(password.length < 6){
setError("Password must be at least 6 characters");
return;
}

// 🔥 Safe localStorage read
let savedUser;
try {
  savedUser = JSON.parse(localStorage.getItem("user"));
} catch {
  savedUser = null;
}

if(!savedUser){
setError("No account found. Please sign up first.");
return;
}

if(username !== savedUser.email || password !== savedUser.password){
setError("Invalid email or password");
return;
}

// ✅ SUCCESS LOGIN
setIsLoggedIn(true);
sessionStorage.setItem("isLoggedIn","true"); // 🔥 FIXED (use sessionStorage)

};

return(

<div className="login-page">

<div className="login-card">

<div className="avatar">
<img
src="https://img.freepik.com/premium-vector/user-profile-person-avatar-identity-login-icon-vector_1277826-995.jpg"
alt="User"
/>
</div>

<h2 className="login-title">Welcome to SubTracker</h2>

<p className="login-subtitle">
Track all your subscriptions easily
</p>

{/* 🔥 ERROR MESSAGE */}
{error && <p className="error-text">{error}</p>}

<div className="input-group">
<span>👤</span>
<input
type="text"
placeholder="Email"
value={username}
onChange={(e)=>setUsername(e.target.value)}
 autoComplete="email"
/>
</div>

<div className="input-group">
<span>🔒</span>
<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
autoComplete="current-password"
/>
</div>

<button onClick={handleLogin}>
Login
</button>

{/* 🔥 SIGNUP LINK */}
<p 
onClick={()=>setPage("signup")} 
style={{
  cursor:"pointer",
  marginTop:"10px",
  color:"#007bff",
  fontWeight:"bold"
}}>
  Don't have an account? Sign Up
</p>

</div>

</div>

)

}

export default Login;