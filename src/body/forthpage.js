import React from "react";
import step1Image from "../assets/images/image1.png";
import step2Image from "../assets/images/image3.png";
import step3Image from "../assets/images/image4.png";
import "./ProcessPage.css";

export default function ProcessPage() {
  return (
    <section className="process">
      <div className="process-header">
        <p className="process-tag">Process</p>
        <h2>Three steps</h2>
        <p className="process-sub">From signup to funded in weeks</p>
      </div>

      <div className="process-cards">
        <div className="card">
          <img src={step1Image} alt="step1" />
          <p className="step">First</p>
          <h3>Sign up and build your profile</h3>
          <p>Create your startup story here</p>
          <span>Arrow →</span>
        </div>

        <div className="card">
          <img src={step2Image} alt="step2" />
          <p className="step">Second</p>
          <h3>Launch your fundraising campaign</h3>
          <p>Set your goal and go live</p>
          <span>Arrow →</span>
        </div>

        <div className="card">
          <img src={step3Image} alt="step3" />
          <p className="step">Third</p>
          <h3>Get funded by serious investors</h3>
          <p>Close deals and start building</p>
          <span>Arrow →</span>
        </div>
      </div>
    </section>
  );
}
