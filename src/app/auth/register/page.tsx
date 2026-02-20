"use client";

import Link from "next/link";
import { FaEye, FaGoogle } from "react-icons/fa";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  async function handleEmailRegistration(data: {
    fullName: string;
    email: string;
    password: string;
    accountType: "user" | "seller" | null;
    terms: boolean;
  }) {
    setError("");

    if (!data.terms) {
      setError("You must agree to the Terms of Service");
      return { error: "You must agree to the Terms of Service" };
    }

    try {
      console.log("Registering user:", data);

      const res = await signIn("credentials", {
        redirect: false,
        email: data.email,
        password: data.password,
      });

      if (res?.error) {
        setError(res.error);
        return { error: res.error };
      } else {
        router.push("/products");
        return { error: null };
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        setError(error.message);
        return { error: error.message };
      } else {
        const genericErrorMessage = "An unknown error occurred";
        setError(genericErrorMessage);
        return { error: genericErrorMessage };
      }
    }
  }

  async function handleGoogleSignUp() {
    await signIn("google", { callbackUrl: "/products" });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      fullName: formData.get("fullName") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      accountType: formData.get("account-type") as "user" | "seller" | null,
      terms: formData.get("terms") === "on",
    };

    await handleEmailRegistration(data);
  }

  return (
    <main className="flex-1 flex flex-col md:flex-row min-h-screen">
      <div className="hidden md:flex md:w-1/2 relative bg-primary overflow-hidden items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDHuxIqUPGWIY_9icsNYSx_VPbHVcfy8xj6UdMb1HG89LsbFN1gPqXR4itg6cvy02ZYOiHRsq1B1kGT2P1mgs0-kpWBv_Owm8ZMKU8PG-ezzfMdcsWnfQpJ_nwoBGcLNWvqeNzdUG9eYDJMzGKc5NBH1QsY6ov0r56aoOQ_4Y3hJWOXrQsC5p-ndEph5Av0QzErrt52JCuKEwpzRn_lU5XgJiw46SAvtr_3dLi4C9l62yuonPrJ4DK-kV_dO4hmqfPh8COANzGnoaFS")',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-black/80" />
        <div className="relative z-10 p-16 flex flex-col gap-8 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full w-fit">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white text-xs font-bold uppercase tracking-wider">
              Live Community
            </span>
          </div>
          <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-[1.1] tracking-tight">
            Grow your business with your neighbors.
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-medium leading-relaxed">
            Connect with local buyers and fellow artisans. We provide the tools;
            you provide the craft.
          </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 md:px-24 bg-white dark:bg-slate-900">
        <div className="w-full max-w-[440px] flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-slate-900 dark:text-white text-[32px] font-black leading-tight">
              Create account
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-base font-medium">
              Join our community marketplace today
            </p>
          </div>

          <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl h-14">
            <label className="flex-1 relative cursor-pointer group">
              <input
                defaultChecked
                className="sr-only peer"
                name="account-type"
                type="radio"
                value="user"
              />
              <div className="h-full flex items-center justify-center rounded-xl transition-all duration-200 peer-checked:bg-white peer-checked:shadow-sm peer-checked:text-primary text-slate-500 font-bold text-sm">
                As a User
              </div>
            </label>
            <label className="flex-1 relative cursor-pointer group">
              <input
                className="sr-only peer"
                name="account-type"
                type="radio"
                value="seller"
              />
              <div className="h-full flex items-center justify-center rounded-xl transition-all duration-200 peer-checked:bg-white peer-checked:shadow-sm peer-checked:text-primary text-slate-500 font-bold text-sm">
                As a Seller
              </div>
            </label>
          </div>

          <button
            onClick={handleGoogleSignUp}
            className="flex w-full items-center justify-center rounded-2xl h-14 px-5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white gap-3 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all duration-200 font-bold text-base shadow-sm active:scale-[0.99]"
          >
            <FaGoogle className="w-5 h-5 text-red-500" />
            Sign up with Google
          </button>

          <div className="relative flex items-center">
            <div className="grow border-t border-slate-100 dark:border-slate-800" />
            <span className="shrink mx-4 text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">
              or with email
            </span>
            <div className="grow border-t border-slate-100 dark:border-slate-800" />
          </div>

          <form onSubmit={onSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">
                Full Name
              </label>
              <input
                className="w-full h-14 rounded-2xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 px-5 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all dark:placeholder-slate-600 text-base"
                placeholder="John Doe"
                type="text"
                name="fullName"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">
                Email Address
              </label>
              <input
                className="w-full h-14 rounded-2xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 px-5 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all dark:placeholder-slate-600 text-base"
                placeholder="john@example.com"
                type="email"
                name="email"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">
                Password
              </label>
              <div className="relative">
                <input
                  className="w-full h-14 rounded-2xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 px-5 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all dark:placeholder-slate-600 text-base"
                  placeholder="••••••••"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer text-xl hover:text-primary transition-colors"
                >
                  <FaEye />
                </button>
              </div>
              {error && (
                <p className="text-xs font-bold text-red-500 dark:text-red-400 ml-1 mt-1">
                  {error}
                </p>
              )}
            </div>

            <div className="flex items-start gap-3 mt-1">
              <input
                className="mt-1 size-5 rounded-lg border-slate-300 text-primary focus:ring-primary/20 transition-all cursor-pointer"
                id="terms"
                name="terms"
                type="checkbox"
              />
              <label
                className="text-sm text-slate-500 dark:text-slate-400 leading-snug cursor-pointer select-none"
                htmlFor="terms"
              >
                I agree to the{" "}
                <Link
                  className="text-primary font-bold hover:underline"
                  href="#"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  className="text-primary font-bold hover:underline"
                  href="#"
                >
                  Privacy Policy
                </Link>
                .
              </label>
            </div>

            <button
              className="w-full h-14 bg-primary hover:bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-primary/20 transition-all mt-4 active:scale-[0.98] text-base"
              type="submit"
            >
              Create Account
            </button>
          </form>

          <div className="text-center">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Already have an account?
              <Link
                className="text-primary font-black hover:underline ml-1"
                href="/auth/login"
              >
                Log in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
