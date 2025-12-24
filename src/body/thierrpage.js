import React from "react";
import "./ThirdPage.css";
import Logo from "../assets/images/Logo.png";
import Logo2 from "../assets/images/Placeholder Logo.png";

function ThirdPage() {
  return (
    <section className="third-page">

      {/* Trusted Section */}
      <p className="trusted-text">
        Trusted by investors and founders worldwide
      </p>

      <div className="logo-row">
        <img src={Logo} alt="Logo" />
        <img src={Logo2} alt="Logo2" />
        <img src={Logo} alt="Logo" />
        <img src={Logo2} alt="Logo2" />
        <img src={Logo} alt="Logo" />
        <img src={Logo2} alt="Logo2" />
      </div>

      {/* Mission Section */}
      <p className="mission-label">Mission</p>

      <h1 className="mission-title">
        We back the builders
      </h1>

      <p className="mission-description">
        FundLaunch exists to remove the barriers between founders and capital.
        We believe great ideas deserve to be funded, and investors deserve
        access to the best opportunities.
      </p>

      <div className="logo-row secondary">
        <img src={Logo} alt="Logo" />
        <img src={Logo2} alt="Logo2" />
        <img src={Logo} alt="Logo" />
        <img src={Logo2} alt="Logo2" />
      </div>

      {/* Buttons */}
      <div className="button-group">
        <button className="btn-outline">Learn</button>
        <button className="btn-arrow">→</button>
      </div>

    </section>
  );
}

export default ThirdPage;
