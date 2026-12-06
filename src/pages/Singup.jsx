
import { Link } from "react-router-dom";
import "./Auth.css";

function Signup() {
  return (
    <div className="auth-page">
      <div className="auth-card signup-card">

        <img src="/logo.webp" alt="Maleeha Clinic" />

        <h2>Create Account</h2>
        <p className="auth-subtitle">
          Join Maleeha Clinic for better healthcare
        </p>

        <form>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="03XXXXXXXXX"
            required
          />

          <label>Date of Birth</label>
          <input type="date" required />

          <label>Gender</label>
          <select required defaultValue="">
            <option value="" disabled>Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <label>Password</label>
          <input
            type="password"
            placeholder="Create password"
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm password"
            required
          />

          <button type="submit" className="auth-button">
            Create Account
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?
          <Link to="/login"> Login Here</Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;
