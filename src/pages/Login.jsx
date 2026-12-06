
import { Link } from "react-router-dom";
import "./Auth.css";

function Login() {
  return (
    <div className="auth-page">
      <div className="auth-card">

        <img src="/logo.webp" alt="Maleeha Clinic" />

        <h2>Welcome Back!</h2>
        <p className="auth-subtitle">
          Login to your Maleeha Clinic account
        </p>

        <form>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit" className="auth-button">
            Login
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?
          <Link to="/signup"> Create New Account</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
