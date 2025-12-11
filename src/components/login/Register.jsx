import { useState } from "react";
import { Lock, Mail, User, Loader2, KeyRound } from "lucide-react"; 

const SignUp = () => {
  const [form, setForm] = useState({ 
    fullName: "", 
    email: "", 
    password: "", 
    confirmPassword: "", 
    agreeToTerms: false 
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // --- TEMPORARILY REMOVED: No centralized handleChange function needed for this test ---

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!form.agreeToTerms) {
      setError("You must agree to the terms and policies to register.");
      return;
    }

    setLoading(true);
    try {
      // TODO: Replace with real user registration API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Registration payload:", form);
      alert("Registration successful! Check console for payload.");
    } catch (err) {
      setError("Registration failed. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };


  return (
    <section 
      className="flex min-h-screen items-center justify-center bg-slate-50 p-4 signup-page-bg"
    >
      {/* Main Split Card Container */}
      <div 
        className="flex w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-slate-300/80 ring-1 ring-slate-100/80 signup-card"
      >
        
        {/* ⭐ Left Accent Panel (Branding/Context) */}
        <div 
          className="hidden md:flex flex-col justify-between p-10 w-full md:w-2/5 bg-gradient-to-br from-lime-600 to-green-700 text-white signup-sidebar-bg"
        >
          <div>
            <div 
              className="text-3xl font-extrabold tracking-tight signup-brand-text"
            >
              Health <span className="font-light">Helpline</span>
            </div>
            <h2 
              className="mt-8 text-2xl font-bold leading-snug signup-sidebar-title"
            >
              Join Our Care Network
            </h2>
            <p 
              className="mt-4 text-sm opacity-85 signup-sidebar-text"
            >
              Create your authorized account to access specialized tools, training materials, and patient coordination features.
            </p>
          </div>
          <div 
            className="mt-10 text-xs opacity-70 signup-sidebar-footer"
          >
            &copy; 2025 Health Helpline. <br/> All rights reserved.
          </div>
        </div>

        {/* ⭐ Right Form Panel */}
        <div 
          className="p-8 md:p-12 w-full md:w-3/5 signup-form-panel"
        >
          
          <h1 
            className="text-2xl font-bold text-slate-900 mb-2 signup-title"
          >
            Create Your Account
          </h1>
          <p 
            className="text-sm text-slate-500 mb-6 border-b pb-4 signup-subtitle"
          >
            Registration is required for all staff and certified partners.
          </p>

          {/* Error Message Display */}
          {error && (
            <div 
              className="mb-4 rounded-lg bg-red-100 p-3 text-sm font-medium text-red-700 signup-error"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5 text-sm">
            
            {/* 🛑 Full Name Input (INLINE UPDATE) */}
            <div className="relative">
              <label htmlFor="fullName" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 transition-all duration-300 login-label">
                Full Name
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm focus-within:border-lime-500 focus-within:ring-2 focus-within:ring-lime-500/20 transition-all duration-300 login-input-container">
                <User className="h-5 w-5 text-lime-600 login-input-icon" />
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="fullName"
                  required
                  className="w-full bg-transparent text-base outline-none placeholder:text-slate-400 login-input-field"
                  placeholder="Enter your full name"
                  value={form.fullName}
                  // CRITICAL INLINE FIX
                  onChange={(e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))}
                />
              </div>
            </div>

            {/* 🛑 Email Input (INLINE UPDATE) */}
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
                  // CRITICAL INLINE FIX
                  onChange={(e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))}
                />
              </div>
            </div>

            {/* Password Grid (for password and confirm password) */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              
              {/* 🛑 Password Input (INLINE UPDATE) */}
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
                    autoComplete="new-password"
                    required
                    className="w-full bg-transparent text-base outline-none placeholder:text-slate-400 login-input-field"
                    placeholder="Password"
                    value={form.password}
                    // CRITICAL INLINE FIX
                    onChange={(e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))}
                  />
                </div>
              </div>
              
              {/* 🛑 Confirm Password Input (INLINE UPDATE) */}
              <div className="relative">
                <label htmlFor="confirmPassword" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 transition-all duration-300 login-label">
                  Confirm Password
                </label>
                <div className="flex items-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm focus-within:border-lime-500 focus-within:ring-2 focus-within:ring-lime-500/20 transition-all duration-300 login-input-container">
                  <KeyRound className="h-5 w-5 text-lime-600 login-input-icon" />
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                    className="w-full bg-transparent text-base outline-none placeholder:text-slate-400 login-input-field"
                    placeholder="Confirm Password"
                    value={form.confirmPassword}
                    // CRITICAL INLINE FIX
                    onChange={(e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            {/* Terms Checkbox */}
            <div className="pt-2">
                <label 
                  className="inline-flex items-center gap-3 text-xs text-slate-700 signup-terms-label"
                >
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={form.agreeToTerms}
                    // Checkbox value needs to use e.target.checked
                    onChange={(e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.checked }))}
                    required
                    className="h-4 w-4 rounded-md border-slate-300 text-lime-600 focus:ring-lime-500 login-checkbox"
                  />
                  <span className="font-medium leading-tight">
                    I agree to the <a href="#" 
                    className="font-bold text-lime-700 hover:underline signup-link-btn"
                    >Terms of Service</a> and Data Privacy Policies.
                  </span>
                </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="group mt-6 inline-flex w-full items-center justify-center rounded-xl bg-lime-600 px-6 py-3 text-base font-bold text-white shadow-lg shadow-lime-600/50 transition duration-200 
                        hover:bg-lime-700 hover:shadow-xl hover:shadow-lime-700/70 
                        active:translate-y-px active:shadow-md 
                        disabled:cursor-not-allowed disabled:bg-slate-400 disabled:shadow-none signup-submit-btn"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin mr-2" />
                  Registering...
                </>
              ) : (
                "Complete Registration"
              )}
            </button>

            {/* Login Link */}
            <p 
              className="mt-4 text-center text-sm text-slate-600 signup-footer-text"
            >
              Already have an account? 
              <a 
                href="/login" 
                className="font-bold text-lime-700 ml-1 hover:text-lime-600 signup-link-btn"
              >
                Sign in
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default SignUp;