"use client";

import { useState } from "react";
import Link from "next/link";
export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      alert(`Reset link sent to: ${email}`);
      setIsSubmitting(false);
      setEmail("");
    }, 1200);
  };

  return (
    <div className="min-h-screen flex flex-col font-display bg-background-light dark:bg-background-dark transition-colors duration-300">
      <header className="w-full bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg text-slate-900">
              <span className="material-symbols-outlined block text-2xl">
                grid_view
              </span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Marketplace
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <button className="px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
              Help
            </button>
            <Link
              href="/login"
              className="px-5 py-2 bg-primary hover:bg-primary/90 text-slate-900 text-sm font-bold rounded-lg transition-all shadow-sm"
            >
              Login
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center p-6">
        <div className="w-full max-w-[480px] bg-white dark:bg-slate-900/50 p-8 md:p-12 rounded-xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800">
          <div className="flex flex-col items-center text-center mb-10">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary text-4xl">
                lock_reset
              </span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight mb-3">
              Forgot Password?
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed max-w-[320px]">
              Enter the email address associated with your account and we'll
              send you a link to reset your password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1"
              >
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                  <span className="material-symbols-outlined text-xl">
                    mail
                  </span>
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. name@company.com"
                  required
                  className="
                    w-full pl-11 pr-4 py-3.5
                    bg-slate-50 dark:bg-slate-800/50
                    border border-slate-200 dark:border-slate-700
                    rounded-lg
                    focus:ring-2 focus:ring-primary focus:border-primary
                    outline-none text-slate-900 dark:text-slate-100
                    placeholder:text-slate-400
                    transition-all
                  "
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="
                w-full bg-primary hover:bg-primary/90
                text-slate-900 font-bold py-4 rounded-lg
                shadow-lg shadow-primary/20
                transition-all active:scale-[0.98]
                flex items-center justify-center gap-2
                disabled:opacity-70 disabled:cursor-not-allowed
              "
            >
              {isSubmitting ? (
                <>Sending...</>
              ) : (
                <>
                  <span>Send Reset Link</span>
                  <span className="material-symbols-outlined text-xl">
                    arrow_forward
                  </span>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-lg">
                keyboard_backspace
              </span>
              Back to Login
            </Link>
          </div>
        </div>
      </main>

      <div className="fixed top-0 right-0 -z-10 w-1/3 h-1/3 bg-primary/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="fixed bottom-0 left-0 -z-10 w-1/3 h-1/3 bg-primary/5 blur-[120px] rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <footer className="w-full py-8 text-center">
        <p className="text-slate-400 dark:text-slate-500 text-xs">
          © 2024 Marketplace Inc. All rights reserved.
          <span className="mx-2 text-slate-300">|</span>
          <a
            href="#"
            className="hover:text-primary underline transition-colors"
          >
            Privacy Policy
          </a>
        </p>
      </footer>
    </div>
  );
}
