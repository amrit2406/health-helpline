import { useState } from "react";
import { Lock, Mail, Loader2 } from "lucide-react"; 

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  // 🟢 The Correct and Confirmed Handle Change Function
  const handleChange = (e) => {
    const { name, value } = e.target;
    // CRITICAL FIX: Ensures all existing fields are preserved.
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Login payload:", form);
    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-slate-50 p-4 login-page-bg">
      <div className="flex w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-slate-300/80 ring-1 ring-slate-100/80 login-card">
        
        {/* ⭐ Left Accent Panel (Branding/Context) */}
        <div className="hidden md:flex flex-col justify-between p-8 w-full md:w-2/5 bg-gradient-to-br from-lime-600 to-green-700 text-white login-sidebar-bg">
          <div>
            <div className="text-3xl font-extrabold tracking-tight login-brand-text">
              Health <span className="font-light">Helpline</span>
            </div>
            <h2 className="mt-8 text-2xl font-bold leading-snug login-sidebar-title">
              Your Secure <br />Patient Care Hub
            </h2>
            <p className="mt-4 text-sm opacity-85 login-sidebar-text">
              Securely access patient records, appointment schedules, and staff communication tools.
            </p>
          </div>
          <div className="mt-10 text-xs opacity-70 login-sidebar-footer">
            &copy; 2025 Health Helpline. <br/> All rights reserved.
          </div>
        </div>

        {/* ⭐ Right Form Panel */}
        <div className="p-8 md:p-12 w-full md:w-3/5 login-form-panel">
          
          <h1 className="text-2xl font-bold text-slate-900 mb-2 login-title">
            Login to Dashboard
          </h1>
          <p className="text-sm text-slate-500 mb-8 border-b pb-4 login-subtitle">
            Enter your credentials to continue.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6 text-sm">
            
            {/* 🛑 Email Input (REVERTED TO NATIVE INPUT FOR TESTING) */}
            <div className="relative">
              <label htmlFor="email" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 transition-all duration-300 login-label">
                Email Address
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm focus-within:border-lime-500 focus-within:ring-2 focus-within:ring-lime-500/20 transition-all duration-300 login-input-container">
                <Mail className="h-5 w-5 text-lime-600 login-input-icon" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full bg-transparent text-base outline-none placeholder:text-slate-400 login-input-field"
                  placeholder="Enter your email address"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* 🛑 Password Input (REVERTED TO NATIVE INPUT FOR TESTING) */}
            <div className="relative">
              <label htmlFor="password" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 transition-all duration-300 login-label">
                Password
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm focus-within:border-lime-500 focus-within:ring-2 focus-within:ring-lime-500/20 transition-all duration-300 login-input-container">
                <Lock className="h-5 w-5 text-lime-600 login-input-icon" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="w-full bg-transparent text-base outline-none placeholder:text-slate-400 login-input-field"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                />
              </div>
            </div>
            {/* --- END INPUT REPLACEMENT --- */}

            {/* Controls: Remember Me & Forgot Password */}
            <div className="flex items-center justify-between pt-1 text-xs">
              <label className="inline-flex items-center gap-2 text-slate-700 login-checkbox-label">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded-md border-slate-300 text-lime-600 focus:ring-lime-500 login-checkbox"
                />
                <span className="font-medium">Remember me</span>
              </label>
              <button
                type="button"
                className="font-bold text-lime-700 hover:text-lime-600 transition duration-150 login-forgot-btn"
              >
                Forgot password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="group mt-4 inline-flex w-full items-center justify-center rounded-xl bg-lime-600 px-6 py-3 text-base font-bold text-white shadow-lg shadow-lime-600/50 transition duration-200 
                        hover:bg-lime-700 hover:shadow-xl hover:shadow-lime-700/70 
                        active:translate-y-px active:shadow-md 
                        disabled:cursor-not-allowed disabled:bg-slate-400 disabled:shadow-none login-submit-btn"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin mr-2" />
                  Signing in...
                </>
              ) : (
                "Login Securely"
              )}
            </button>

            {/* Footer Text */}
            <p className="pt-4 text-[11px] text-center text-slate-500 login-footer-text">
              Your login confirms agreement to our privacy and confidentiality policies.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Login;