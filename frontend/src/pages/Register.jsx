import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "", email: "", password: "", role: "customer",
    phone: "", city: "", agency_name: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await register(form);
      if (user.role === "agent") navigate("/agent");
      else navigate("/dashboard");
    } catch (err) {
      const data = err?.response?.data;
      setError(data ? Object.values(data).flat().join(" ") : "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Create Your Account</h2>
        <p className="auth-sub">Sign up as a customer or an insurance agent</p>

        {error && <div className="alert-error">{error}</div>}

        <label>I am a</label>
        <div className="role-toggle">
          <button
            type="button"
            className={form.role === "customer" ? "role-btn active" : "role-btn"}
            onClick={() => setForm({ ...form, role: "customer" })}
          >
            Customer
          </button>
          <button
            type="button"
            className={form.role === "agent" ? "role-btn active" : "role-btn"}
            onClick={() => setForm({ ...form, role: "agent" })}
          >
            Insurance Agent
          </button>
        </div>

        <label>Username</label>
        <input required value={form.username} onChange={update("username")} />

        <label>Email</label>
        <input required type="email" value={form.email} onChange={update("email")} />

        <label>Password</label>
        <input required type="password" minLength={6} value={form.password} onChange={update("password")} />

        <label>Phone</label>
        <input value={form.phone} onChange={update("phone")} />

        {form.role === "customer" && (
          <>
            <label>City</label>
            <input value={form.city} onChange={update("city")} />
          </>
        )}

        {form.role === "agent" && (
          <>
            <label>Agency Name</label>
            <input value={form.agency_name} onChange={update("agency_name")} />
          </>
        )}

        <button className="btn btn-primary btn-full" disabled={loading}>
          {loading ? "Creating account..." : "Sign Up"}
        </button>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}
