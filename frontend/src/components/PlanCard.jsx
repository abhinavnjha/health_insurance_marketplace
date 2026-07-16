import { Link } from "react-router-dom";

export default function PlanCard({ plan, selected, onToggleCompare }) {
  const lakh = (val) => `₹${(val / 100000).toFixed(0)}L`;

  return (
    <div className={`plan-card ${selected ? "plan-card-selected" : ""}`}>
      <div className="plan-card-top">
        <div>
          <p className="company-tag">{plan.company_name}</p>
          <h3>{plan.name}</h3>
        </div>
        <div className="rating-badge">⭐ {plan.company_rating}</div>
      </div>

      <div className="plan-stats">
        <div>
          <span className="stat-label">Cover</span>
          <span className="stat-value">{lakh(plan.sum_insured)}</span>
        </div>
        <div>
          <span className="stat-label">Premium/yr</span>
          <span className="stat-value price">₹{Number(plan.premium_yearly).toLocaleString("en-IN")}</span>
        </div>
        <div>
          <span className="stat-label">Cashless Hospitals</span>
          <span className="stat-value">{plan.cashless_hospitals.toLocaleString("en-IN")}+</span>
        </div>
      </div>

      <ul className="plan-tags">
        <li className={plan.no_claim_bonus ? "tag-yes" : "tag-no"}>
          {plan.no_claim_bonus ? "✓" : "✕"} No Claim Bonus
        </li>
        <li className={plan.maternity_cover ? "tag-yes" : "tag-no"}>
          {plan.maternity_cover ? "✓" : "✕"} Maternity Cover
        </li>
        <li className="tag-neutral">Room rent: {plan.room_rent_limit}</li>
      </ul>

      <div className="plan-card-actions">
        <label className="compare-checkbox">
          <input type="checkbox" checked={selected} onChange={() => onToggleCompare(plan.id)} />
          Add to Compare
        </label>
        <Link to={`/plans/${plan.id}`} className="btn btn-primary btn-sm">
          View Details
        </Link>
      </div>
    </div>
  );
}
