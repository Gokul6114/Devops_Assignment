import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Auth.css";

function SignupPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", password: "", aadhar: "" });
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState(null);
  const [otpSent, setOtpSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const sendOtp = () => {
    if (!formData.name || !formData.password || !formData.aadhar) {
      alert("Please fill all fields!");
      return;
    }
    const otpValue = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otpValue);
    setOtpSent(true);
    alert(`Your OTP is: ${otpValue}`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (otp !== generatedOtp) {
      alert("❌ Invalid OTP");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      alert("✅ Signup successful! Please login.");
      navigate("/login");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="auth-container">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <label>
          Name:
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </label>
        <label>
          Password:
          <input type="password" name="password" value={formData.password} onChange={handleChange} required />
        </label>
        <label>
          Aadhar Number:
          <input type="text" name="aadhar" value={formData.aadhar} onChange={handleChange} required />
        </label>

        {!otpSent ? (
          <button type="button" onClick={sendOtp}>Send OTP</button>
        ) : (
          <>
            <label>
              Enter OTP:
              <input type="text" value={otp} onChange={(e) => setOtp(e.target.value)} required />
            </label>
            <button type="submit">Signup</button>
          </>
        )}
      </form>

      {/* Already have an account link */}
      <p style={{ marginTop: "15px" }}>
        Already have an account? <Link to="/login">Click here to login</Link>
      </p>
    </div>
  );
}

export default SignupPage;
