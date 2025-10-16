import React from "react";
import "./login.css";

const Auth = () => {
  return (
    <div className="auth-container">
        <div className="auth_2"></div>
      <div className="logo-section">
        <img
          src="Captura de pantalla 2025-02-21 134513.png"
          alt="TDBSAN"
          className="logo-img"
        />
        <h2 className="logo-text">TDBSAN</h2>
      </div>
      <div className="auth-card">
        <h3 className="login-title">REGISTER</h3>
        <form action="login.php" method="POST">
          <input
            type="text"
            name="userPhone"
            placeholder="Phone Number"
            required
            className="input-field"
          />
          <button type="submit" className="btn-submit">NEXT</button>
        </form>
        <div className="separator">
          <div className="line"></div>
          <span>OR WITH</span>
          <div className="line"></div>
        </div>
        <div className="button-group">
          <button className="btn-secondary">SIGN UP</button>
          <button className="btn-secondary">SIGN UP</button>
        </div>
        <div className="social-icons">
          <a href="#">
            <img src="facebook.png" alt="Facebook" className="social-icon" />
          </a>
          <a href="#">
            <img src="icons8-logo-de-google-48.png" alt="Google" className="social-icon" />
          </a>
        </div>
        <p className="login-text">
          Have an account? <a href="#" className="login-link">Log in</a>
        </p>
      </div>
    </div>
  );
};

export default Auth;
