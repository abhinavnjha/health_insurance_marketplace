import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function Companies() {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    api.get("/companies/").then(({ data }) => setCompanies(data));
  }, []);

  return (
    <div className="companies-page">
      <h1>Our Partner Insurance Companies</h1>
      <p className="page-sub">All companies verified and ranked by claim settlement ratio & customer rating.</p>

      <div className="companies-grid">
        {companies.map((c) => (
          <div key={c.id} className="company-card">
            <div className="company-card-head">
              <h3>{c.name}</h3>
              <span className="rating-badge">⭐ {c.customer_rating}</span>
            </div>
            <p>{c.description}</p>
            <div className="company-mini-stats">
              <div><strong>{c.claim_settlement_ratio}%</strong><span>Claim Ratio</span></div>
              <div><strong>{c.network_hospitals_count.toLocaleString("en-IN")}+</strong><span>Hospitals</span></div>
              <div><strong>{c.plans_count}</strong><span>Plans</span></div>
            </div>
            <Link to={`/plans?company=${c.id}`} className="btn btn-outline btn-full">
              View Plans
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
