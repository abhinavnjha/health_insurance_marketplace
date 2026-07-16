import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function PlanDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [plan, setPlan] = useState(null);
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get(`/plans/${id}/`).then(({ data }) => setPlan(data));
  }, [id]);

  const handleApply = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (user.role !== "customer") {
      setMessage("Only customers can purchase a policy.");
      return;
    }
    setApplying(true);
    setMessage("");
    try {
      await api.post("/policies/", { plan: plan.id });
      setMessage("Application submitted! An agent will contact you shortly to activate your policy.");
    } catch (e) {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setApplying(false);
    }
  };

  if (!plan) return <p className="loading-text">Loading plan...</p>;

  return (
    <div className="plan-detail-page">
      <div className="plan-detail-header">
        <div>
          <p className="company-tag">{plan.company.name}</p>
          <h1>{plan.name}</h1>
          <p className="plan-desc">{plan.description}</p>
        </div>
        <div className="price-box">
          <span className="price-big">₹{Number(plan.premium_yearly).toLocaleString("en-IN")}</span>
          <span className="price-sub">per year</span>
          <button className="btn btn-primary btn-full" onClick={handleApply} disabled={applying}>
            {applying ? "Processing..." : "Apply / Buy Now"}
          </button>
          {message && <p className="apply-message">{message}</p>}
        </div>
      </div>

      <div className="plan-detail-grid">
        <div className="detail-card">
          <h4>Sum Insured</h4>
          <p>₹{Number(plan.sum_insured).toLocaleString("en-IN")}</p>
        </div>
        <div className="detail-card">
          <h4>Room Rent Limit</h4>
          <p>{plan.room_rent_limit}</p>
        </div>
        <div className="detail-card">
          <h4>Co-pay</h4>
          <p>{plan.co_pay_percent}%</p>
        </div>
        <div className="detail-card">
          <h4>PED Waiting Period</h4>
          <p>{plan.pre_existing_disease_wait_months} months</p>
        </div>
        <div className="detail-card">
          <h4>Cashless Hospitals</h4>
          <p>{plan.cashless_hospitals.toLocaleString("en-IN")}+</p>
        </div>
        <div className="detail-card">
          <h4>Entry Age</h4>
          <p>{plan.min_entry_age} - {plan.max_entry_age} years</p>
        </div>
      </div>

      <div className="benefits-section">
        <h2>Key Benefits</h2>
        <ul className="benefits-list">
          {plan.benefits.map((b) => (
            <li key={b.id} className={b.included ? "benefit-yes" : "benefit-no"}>
              {b.included ? "✓" : "✕"} {b.title}
            </li>
          ))}
        </ul>
      </div>

      <div className="company-section">
        <h2>About {plan.company.name}</h2>
        <p>{plan.company.description}</p>
        <div className="company-stats">
          <div><strong>{plan.company.claim_settlement_ratio}%</strong><span>Claim Settlement Ratio</span></div>
          <div><strong>{plan.company.network_hospitals_count.toLocaleString("en-IN")}+</strong><span>Network Hospitals</span></div>
          <div><strong>⭐ {plan.company.customer_rating}</strong><span>Customer Rating</span></div>
          <div><strong>{plan.company.established_year}</strong><span>Established</span></div>
        </div>
      </div>
    </div>
  );
}
