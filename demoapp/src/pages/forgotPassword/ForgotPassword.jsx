import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../login/Login.css";
import { forgotPassword } from "../../services/authServices.js";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleForgotPassword = async () => {
    if (!email) {
      setError("Email is required");
      return;
    }
    try {
      setLoading(true);
      setError("");
      setSuccess("");
      await forgotPassword(email);
      setSuccess("If this email exists, a reset link has been sent.");
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Forgot Password</h2>
        {error && <p className="error-text">{error}</p>}
        {success && <p className="success-text">{success}</p>}

        <p className="login-subtitle">
          Enter your email and we’ll send you a reset link.
        </p>

        <input
          className="login-input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
        />

        <button
          className="login-button"
          onClick={handleForgotPassword}
          disabled={loading}
        >
          {loading ? "Sending Reset Link..." : "Send Reset Link"}
        </button>

        <p className="login-link">
          <span onClick={() => navigate("/login")}>Back to Sign In</span>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
