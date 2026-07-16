import { useState } from "react";
import { Link } from "react-router-dom";

export default function CompareBar({ selectedPlans, onRemove, onClear }) {
  const [showTable, setShowTable] = useState(false);

  const rows = [
    { label: "Company", key: (p) => p.company_name },
    { label: "Premium / year", key: (p) => `₹${Number(p.premium_yearly).toLocaleString("en-IN")}` },
    { label: "Sum Insured", key: (p) => `₹${Number(p.sum_insured).toLocaleString("en-IN")}` },
    { label: "Room Rent Limit", key: (p) => p.room_rent_limit },
    { label: "Co-pay", key: (p) => `${p.co_pay_percent}%` },
    { label: "Cashless Hospitals", key: (p) => p.cashless_hospitals.toLocaleString("en-IN") },
    { label: "No Claim Bonus", key: (p) => (p.no_claim_bonus ? "✓ Yes" : "✕ No") },
    { label: "Maternity Cover", key: (p) => (p.maternity_cover ? "✓ Yes" : "✕ No") },
    { label: "Company Rating", key: (p) => `⭐ ${p.company_rating}` },
  ];

  return (
    <>
      <div className="compare-bar">
        <div className="compare-bar-items">
          {selectedPlans.map((p) => (
            <div key={p.id} className="compare-chip">
              {p.name}
              <button onClick={() => onRemove(p.id)}>✕</button>
            </div>
          ))}
        </div>
        <div className="compare-bar-actions">
          <button className="btn btn-outline btn-sm" onClick={onClear}>Clear</button>
          <button
            className="btn btn-primary btn-sm"
            disabled={selectedPlans.length < 2}
            onClick={() => setShowTable(true)}
          >
            Compare ({selectedPlans.length})
          </button>
        </div>
      </div>

      {showTable && (
        <div className="modal-overlay" onClick={() => setShowTable(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Plan Comparison</h2>
              <button className="modal-close" onClick={() => setShowTable(false)}>✕</button>
            </div>
            <div className="compare-table-wrapper">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th>Feature</th>
                    {selectedPlans.map((p) => (
                      <th key={p.id}>{p.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.label}>
                      <td className="row-label">{row.label}</td>
                      {selectedPlans.map((p) => (
                        <td key={p.id}>{row.key(p)}</td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="row-label">Action</td>
                    {selectedPlans.map((p) => (
                      <td key={p.id}>
                        <Link to={`/plans/${p.id}`} className="btn btn-primary btn-sm">
                          Choose This Plan
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
