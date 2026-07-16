import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AgentDashboard() {
  const [policies, setPolicies] = useState([]);
  const [commissions, setCommissions] = useState([]);
  const [tab, setTab] = useState("leads");
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    Promise.all([api.get("/policies/"), api.get("/commissions/")])
      .then(([pRes, cRes]) => {
        setPolicies(pRes.data);
        setCommissions(cRes.data);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const pendingLeads = policies.filter((p) => p.status === "pending" && !p.agent);
  const myPolicies = policies.filter((p) => p.agent_name);

  const handleAssign = async (id) => {
    await api.post(`/policies/${id}/assign_agent/`);
    load();
  };

  const handleActivate = async (id) => {
    await api.post(`/policies/${id}/activate/`);
    load();
  };

  const totalCommission = commissions.reduce((sum, c) => sum + Number(c.amount), 0);
  const paidCommission = commissions.filter((c) => c.paid).reduce((sum, c) => sum + Number(c.amount), 0);

  const monthlySummary = commissions.reduce((acc, c) => {
    const d = new Date(c.created_at);
    const key = d.toLocaleString("en-IN", { month: "long", year: "numeric" });
    if (!acc[key]) acc[key] = { total: 0, paid: 0, count: 0 };
    acc[key].total += Number(c.amount);
    if (c.paid) acc[key].paid += Number(c.amount);
    acc[key].count += 1;
    return acc;
  }, {});

  return (
    <div className="dashboard-page">
      <h1>Agent Dashboard</h1>

      <div className="agent-stats">
        <div className="stat-box">
          <span className="stat-num">{pendingLeads.length}</span>
          <span>New Leads</span>
        </div>
        <div className="stat-box">
          <span className="stat-num">{myPolicies.length}</span>
          <span>My Policies</span>
        </div>
        <div className="stat-box">
          <span className="stat-num">₹{totalCommission.toLocaleString("en-IN")}</span>
          <span>Total Commission</span>
        </div>
        <div className="stat-box">
          <span className="stat-num">₹{paidCommission.toLocaleString("en-IN")}</span>
          <span>Paid Out</span>
        </div>
      </div>

      <div className="tabs">
        <button className={tab === "leads" ? "tab active" : "tab"} onClick={() => setTab("leads")}>
          New Leads ({pendingLeads.length})
        </button>
        <button className={tab === "mine" ? "tab active" : "tab"} onClick={() => setTab("mine")}>
          My Policies ({myPolicies.length})
        </button>
        <button className={tab === "commission" ? "tab active" : "tab"} onClick={() => setTab("commission")}>
          Commissions
        </button>
      </div>

      {loading ? (
        <p className="loading-text">Loading...</p>
      ) : (
        <>
          {tab === "leads" && (
            <div className="policy-list">
              {pendingLeads.length === 0 && <p>No new leads right now.</p>}
              {pendingLeads.map((p) => (
                <div key={p.id} className="policy-card">
                  <div className="policy-card-main">
                    <h3>{p.plan_detail.name}</h3>
                    <p className="company-tag">{p.plan_detail.company_name}</p>
                    <p>Customer: {p.customer_name}</p>
                    <p>Premium: ₹{Number(p.premium_paid).toLocaleString("en-IN")}</p>
                  </div>
                  <button className="btn btn-primary btn-sm" onClick={() => handleAssign(p.id)}>
                    Pick Up Lead
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "mine" && (
            <div className="policy-list">
              {myPolicies.length === 0 && <p>No policies assigned to you yet.</p>}
              {myPolicies.map((p) => (
                <div key={p.id} className="policy-card">
                  <div className="policy-card-main">
                    <h3>{p.plan_detail.name}</h3>
                    <p className="company-tag">{p.plan_detail.company_name}</p>
                    <p>Customer: {p.customer_name}</p>
                    <p>Premium: ₹{Number(p.premium_paid).toLocaleString("en-IN")}</p>
                    {p.policy_number && <p>Policy No: <strong>{p.policy_number}</strong></p>}
                  </div>
                  <div>
                    <span className={`status-badge status-${p.status}`}>{p.status.toUpperCase()}</span>
                    {p.status === "approved" && (
                      <button className="btn btn-primary btn-sm" onClick={() => handleActivate(p.id)}>
                        Activate Policy
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "commission" && (
            <>
              {Object.keys(monthlySummary).length > 0 && (
                <div className="monthly-summary">
                  <h3>Monthly Summary</h3>
                  <div className="monthly-summary-grid">
                    {Object.entries(monthlySummary).map(([month, data]) => (
                      <div key={month} className="monthly-summary-card">
                        <span className="month-label">{month}</span>
                        <span className="month-total">₹{data.total.toLocaleString("en-IN")}</span>
                        <span className="month-detail">
                          {data.count} polic{data.count === 1 ? "y" : "ies"} · ₹{data.paid.toLocaleString("en-IN")} paid
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <table className="commission-table">
                <thead>
                  <tr><th>Policy No</th><th>Customer</th><th>Plan</th><th>Amount</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {commissions.map((c) => (
                    <tr key={c.id}>
                      <td>{c.policy_number}</td>
                      <td>{c.customer_name}</td>
                      <td>{c.plan_name}</td>
                      <td>₹{Number(c.amount).toLocaleString("en-IN")}</td>
                      <td>{c.paid ? "Paid" : "Pending"}</td>
                    </tr>
                  ))}
                  {commissions.length === 0 && (
                    <tr><td colSpan={5}>No commissions yet.</td></tr>
                  )}
                </tbody>
              </table>
            </>
          )}
        </>
      )}
    </div>
  );
}
