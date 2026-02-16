import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../state/auth";

type FormState = { email: string; password: string };
type Errors = Partial<Record<keyof FormState, string>>;

function validate(v: FormState): Errors {
  const e: Errors = {};
  if (!v.email.trim()) e.email = "Email required.";
  else if (!/^[^@]+@[^@]+\.[^@]+$/.test(v.email)) e.email = "Invalid email.";
  if (!v.password) e.password = "Password required.";
  else if (v.password.length < 6) e.password = "Min 6 chars.";
  return e;
}

export default function LoginPage() {
  const [form, setForm] = useState<FormState>({ email: "", password: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation() as any;

  const redirectTo = useMemo(() => (loc.state?.from ? String(loc.state.from) : "/dashboard"), [loc.state]);

  function onChange<K extends keyof FormState>(k: K, val: FormState[K]) {
    setForm((p) => ({ ...p, [k]: val }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const e2 = validate(form);
    setErrors(e2);
    if (Object.keys(e2).length) return;

    setBusy(true);
    // simulate network
    await new Promise((r) => setTimeout(r, 450));
    const res = login(form.email, form.password);
    setBusy(false);

    if (!res.ok) {
      setErrors({ password: res.error });
      return;
    }
    nav("/dashboard", { replace: true });
  }

  return (
    <div className="authWrap">
      <div className="authCard">
        <div className="authBrand">
          <div className="brandMark big">CA</div>
          <div>
            <div className="h2">Login</div>
            <div className="muted small">Mock auth • roles: admin/user</div>
          </div>
        </div>

        <form className="form" onSubmit={onSubmit} noValidate>
          <label className="field">
            <span className="label">Email</span>
            <input value={form.email} onChange={(e)=>onChange("email", e.target.value)} placeholder="admin@codearena.dev" />
            {errors.email && <span className="err">{errors.email}</span>}
          </label>

          <label className="field">
            <span className="label">Password</span>
            <input type="password" value={form.password} onChange={(e)=>onChange("password", e.target.value)} placeholder="admin123" />
            {errors.password && <span className="err">{errors.password}</span>}
          </label>

          <button className="btn primary" disabled={busy}>
            {busy ? "Signing in…" : "Sign in"}
          </button>

          <div className="callout">
            <div><strong>Admin</strong>: admin@codearena.dev / admin123</div>
            <div><strong>User</strong>: user@codearena.dev / user123</div>
          </div>
        </form>
      </div>
    </div>
  );
}
