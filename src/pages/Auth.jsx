import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaHeartbeat,
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

function Auth() {
  const navigate = useNavigate();
  const { login, signup } = useAuth();

  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const switchMode = (m) => {
    setMode(m);
    setError("");
    setShowPass(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (mode === "signup") {
      if (form.name.trim().length < 3) {
        return setError("Please enter your full name.");
      }
      if (!/^[0-9+\s-]{10,15}$/.test(form.phone.trim())) {
        return setError("Please enter a valid phone number.");
      }
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      return setError("Please enter a valid email address.");
    }

    if (form.password.length < 6) {
      return setError("Password must be at least 6 characters.");
    }

    if (mode === "signup" && form.password !== form.confirm) {
      return setError("Passwords do not match.");
    }

    const result =
      mode === "login"
        ? login({ email: form.email.trim(), password: form.password })
        : signup({
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            password: form.password,
          });

    if (!result.ok) {
      return setError(result.message);
    }

    navigate("/"); // login ya signup ke baad seedha Home page
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        {/* LEFT: branding */}
        <div className="auth-side">
          <div className="auth-side-icon">
            <FaHeartbeat />
          </div>
          <span className="auth-side-tag">WELCOME TO</span>
          <h1>MALEEHA CLINIC</h1>
          <p className="auth-side-place">HALA NEW</p>
          <div className="auth-side-line"></div>
          <h3>Your Health, Our Priority</h3>

          <ul className="auth-side-list">
            <li>
              <FaCheckCircle /> Caring and respectful treatment
            </li>
            <li>
              <FaCheckCircle /> Comfortable clinic environment
            </li>
            <li>
              <FaCheckCircle /> Easy to reach in Hala New
            </li>
          </ul>
        </div>

        {/* RIGHT: form */}
        <div className="auth-form-wrap">
          <div className="auth-tabs">
            <button
              type="button"
              className={mode === "login" ? "active" : ""}
              onClick={() => switchMode("login")}
            >
              Login
            </button>
            <button
              type="button"
              className={mode === "signup" ? "active" : ""}
              onClick={() => switchMode("signup")}
            >
              Sign Up
            </button>
          </div>

          <div className="auth-heading">
            <h2>{mode === "login" ? "Welcome Back" : "Create Account"}</h2>
            <p>
              {mode === "login"
                ? "Login to continue to your account."
                : "Sign up to get started with Maleeha Clinic."}
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            {mode === "signup" && (
              <div className="auth-field">
                <FaUser className="auth-field-icon" />
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                />
              </div>
            )}

            <div className="auth-field">
              <FaEnvelope className="auth-field-icon" />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
              />
            </div>

            {mode === "signup" && (
              <div className="auth-field">
                <FaPhoneAlt className="auth-field-icon" />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                />
              </div>
            )}

            <div className="auth-field">
              <FaLock className="auth-field-icon" />
              <input
                type={showPass ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
              />
              <button
                type="button"
                className="auth-eye"
                onClick={() => setShowPass(!showPass)}
                aria-label={showPass ? "Hide password" : "Show password"}
              >
                {showPass ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {mode === "signup" && (
              <div className="auth-field">
                <FaLock className="auth-field-icon" />
                <input
                  type={showPass ? "text" : "password"}
                  name="confirm"
                  placeholder="Confirm Password"
                  value={form.confirm}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
              </div>
            )}

            {mode === "login" && (
              <div className="auth-row">
                <label className="auth-remember">
                  <input type="checkbox" /> Remember me
                </label>
                <a href="#forgot" className="auth-forgot">
                  Forgot password?
                </a>
              </div>
            )}

            {error && <div className="auth-message auth-error">{error}</div>}

            <button type="submit" className="auth-submit">
              {mode === "login" ? "Login" : "Create Account"}
              <FaArrowRight />
            </button>
          </form>

          <p className="auth-switch">
            {mode === "login" ? (
              <>
                Don't have an account?{" "}
                <button type="button" onClick={() => switchMode("signup")}>
                  Sign Up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button type="button" onClick={() => switchMode("login")}>
                  Login
                </button>
              </>
            )}
          </p>

          <Link to="/" className="auth-back">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Auth;