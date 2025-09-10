import React from "react";
import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="landing-page">
      <h1>Welcome to VF Copy</h1>
      <p>Your one-stop solution for Xerox, binding, and document deliveries.</p>
      <div className="cta-buttons">
        <Link to="/signup"><button>Sign Up</button></Link>
        <Link to="/login"><button>Log In</button></Link>
      </div>
    </div>
  );
}

export default LandingPage;
