import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";

function LoginPage({ setLoggedInUser }) {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ name: "", password: "", aadhar: "", otp: "" });
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };

  const sendOtp = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: loginData.name,
          password: loginData.password,
          aadhar: loginData.aadhar,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      const otpValue = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(otpValue);
      setOtpSent(true);
      alert(`Your OTP is: ${otpValue}`);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginData.otp !== generatedOtp) {
      alert("❌ Invalid OTP");
      return;
    }
    setLoggedInUser(loginData.name);
    navigate("/home"); // Redirect to dashboard after login
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin} className="auth-form">
        <label>
          Name:
          <input type="text" name="name" value={loginData.name} onChange={handleChange} required />
        </label>
        <label>
          Password:
          <input type="password" name="password" value={loginData.password} onChange={handleChange} required />
        </label>
        <label>
          Aadhar:
          <input type="text" name="aadhar" value={loginData.aadhar} onChange={handleChange} required />
        </label>

        {!otpSent ? (
          <button type="button" onClick={sendOtp}>Send OTP</button>
        ) : (
          <>
            <label>
              OTP:
              <input type="text" name="otp" value={loginData.otp} onChange={handleChange} required />
            </label>
            <button type="submit">Login</button>
          </>
        )}
      </form>
    </div>
  );
}

export default LoginPage;
