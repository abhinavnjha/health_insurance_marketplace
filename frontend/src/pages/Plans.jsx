import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import PlanCard from "../components/PlanCard";
import CompareBar from "../components/CompareBar";

export default function Plans() {
  const [searchParams] = useSearchParams();
  const [plans, setPlans] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState([]);
  const [filters, setFilters] = useState({
    plan_type: "", company: searchParams.get("company") || "", ordering: "premium_yearly", search: "",
  });

  useEffect(() => {
    api.get("/companies/").then(({ data }) => setCompanies(data));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (filters.plan_type) params.plan_type = filters.plan_type;
    if (filters.company) params.company = filters.company;
    if (filters.ordering) params.ordering = filters.ordering;
    if (filters.search) params.search = filters.search;

    api
      .get("/plans/", { params })
      .then(({ data }) => setPlans(data))
      .finally(() => setLoading(false));
  }, [filters]);

  const toggleCompare = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const selectedPlans = plans.filter((p) => selected.includes(p.id));

  return (
    <div className="plans-page">
      <div className="plans-header">
        <h1>Compare Health Insurance Plans</h1>
        <p>Select up to 3 plans to compare side-by-side, like comparing products on Amazon.</p>
      </div>

      <div className="filters-bar">
        <input
          className="search-input"
          placeholder="Search plan or company..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />

        <select value={filters.plan_type} onChange={(e) => setFilters({ ...filters, plan_type: e.target.value })}>
          <option value="">All Plan Types</option>
          <option value="individual">Individual</option>
          <option value="family">Family Floater</option>
          <option value="senior">Senior Citizen</option>
          <option value="critical">Critical Illness</option>
        </select>

        <select value={filters.company} onChange={(e) => setFilters({ ...filters, company: e.target.value })}>
          <option value="">All Companies</option>
          {companies.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <select value={filters.ordering} onChange={(e) => setFilters({ ...filters, ordering: e.target.value })}>
          <option value="premium_yearly">Price: Low to High</option>
          <option value="-premium_yearly">Price: High to Low</option>
          <option value="-sum_insured">Coverage: High to Low</option>
          <option value="-cashless_hospitals">Most Cashless Hospitals</option>
        </select>
      </div>

      {loading ? (
        <p className="loading-text">Loading plans...</p>
      ) : (
        <div className="plans-grid">
          {plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              selected={selected.includes(plan.id)}
              onToggleCompare={toggleCompare}
            />
          ))}
          {plans.length === 0 && <p>No plans match your filters.</p>}
        </div>
      )}

      {selected.length > 0 && (
        <CompareBar
          selectedPlans={selectedPlans}
          onRemove={toggleCompare}
          onClear={() => setSelected([])}
        />
      )}
    </div>
  );
}
