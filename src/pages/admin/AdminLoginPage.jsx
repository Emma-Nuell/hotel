import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-emerald-deep flex items-center justify-center px-4">
      <div className="bg-white rounded-sm shadow-lg w-full max-w-sm p-6">
        <div className="text-center mb-5">
          <h1 className="font-heading text-2xl text-emerald-deep">Emerald Suites</h1>
          <p className="text-xs text-warm-gray mt-1 font-accent uppercase tracking-wide">
            Admin Portal
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="admin@emeraldsuites.com"
          />
          <Input
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            placeholder="••••••••"
          />
          <Button type="submit" className="w-full">Login</Button>
        </form>

        <div className="mt-4 text-center">
          <button
            onClick={() => navigate("/admin")}
            className="text-sm text-emerald-deep hover:underline font-medium cursor-pointer"
          >
            Skip — View Demo Dashboard →
          </button>
        </div>
      </div>
    </div>
  );
}
