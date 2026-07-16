import { useEffect, useState } from "react";
import api from "../api/axios";

const STATUS_COLORS = {
  pending: "status-pending",
  approved: "status-approved",
  active: "status-active",
  rejected: "status-rejected",
  cancelled: "status-cancelled",
};

export default function CustomerDashboard() {
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/policies/").then(({ data }) => setPolicies(data)).finally(() => setLoading(false));
  }, []);

  return (
    <div className="dashboard-page">
      <h1>My Policies</h1>
      <p className="page-sub">Track the status of your applied and active health insurance policies.</p>

      {loading ? (
        <p className="loading-text">Loading...</p>
      ) : policies.length === 0 ? (
        <div className="empty-state">
          <p>You haven't applied for any policy yet.</p>
          <a href="/plans" className="btn btn-primary">Browse Plans</a>
        </div>
      ) : (
        <div className="policy-list">
          {policies.map((p) => (
            <div key={p.id} className="policy-card">
              <div className="policy-card-main">
                <h3>{p.plan_detail.name}</h3>
                <p className="company-tag">{p.plan_detail.company_name}</p>
                <p>Premium Paid: ₹{Number(p.premium_paid).toLocaleString("en-IN")}</p>
                {p.policy_number && <p>Policy No: <strong>{p.policy_number}</strong></p>}
                {p.agent_name && <p>Handled by Agent: {p.agent_name}</p>}
                <p className="applied-date">Applied on: {new Date(p.applied_at).toLocaleDateString()}</p>
              </div>
              <span className={`status-badge ${STATUS_COLORS[p.status]}`}>{p.status.toUpperCase()}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
