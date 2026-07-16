import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-text">
          <h1>Compare Health Insurance Plans.<br />Choose What's Best For You.</h1>
          <p>
            Just like shopping on Amazon or Flipkart — compare premiums, coverage,
            hospital networks and benefits from top insurance companies, all in one place.
          </p>
          <div className="hero-actions">
            <Link to="/plans" className="btn btn-primary btn-lg">Compare Plans Now</Link>
            <Link to="/companies" className="btn btn-outline btn-lg">Browse Companies</Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature">
          <div className="feature-icon">🔍</div>
          <h3>Compare Side-by-Side</h3>
          <p>See premiums, coverage & benefits from multiple insurers in one table.</p>
        </div>
        <div className="feature">
          <div className="feature-icon">💰</div>
          <h3>Best Price Guaranteed</h3>
          <p>Find the most affordable plan that fits your coverage needs.</p>
        </div>
        <div className="feature">
          <div className="feature-icon">🧑‍💼</div>
          <h3>Expert Agent Support</h3>
          <p>Our certified agents help you pick and process your policy.</p>
        </div>
        <div className="feature">
          <div className="feature-icon">⚡</div>
          <h3>Instant Application</h3>
          <p>Apply online in minutes — no paperwork, no hassle.</p>
        </div>
      </section>

      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step"><span>1</span>Browse & compare plans from top insurers</div>
          <div className="step"><span>2</span>Select the plan that fits your budget</div>
          <div className="step"><span>3</span>Apply online — an agent will assist you</div>
          <div className="step"><span>4</span>Get your policy activated & covered</div>
        </div>
      </section>
    </div>
  );
}
