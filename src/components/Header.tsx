"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

const Header = () => {
  const { data: session, status } = useSession();

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-solid border-[#e0e7e6] px-4 md:px-10 py-3">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-8">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 text-[#111817]">
            <span className="material-symbols-outlined text-primary text-3xl">
              eco
            </span>
            <h2 className="text-[#111817] text-xl font-extrabold tracking-tight">
              Marketplace
            </h2>
          </div>
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              className="text-[#111817] text-sm font-semibold hover:text-primary transition-colors"
              href="/products"
            >
              Shop
            </Link>
            <Link
              className="text-[#111817] text-sm font-semibold hover:text-primary transition-colors"
              href="/products"
            >
              Categories
            </Link>
            <Link
              className="text-[#111817] text-sm font-semibold hover:text-primary transition-colors"
              href="/cart"
            >
              Cart
            </Link>

            {status === "loading" ? null : !session ? (
              <Link
                className="text-[#111817] text-sm font-semibold hover:text-primary transition-colors"
                href="/auth/login"
              >
                Login
              </Link>
            ) : (
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="text-[#111817] text-sm font-semibold hover:text-primary transition-colors"
              >
                Logout
              </button>
            )}

            <Link
              className="text-[#111817] text-sm font-semibold hover:text-primary transition-colors flex items-center gap-1"
              href="#"
            >
              <span className="material-symbols-outlined text-xs">
                energy_savings_leaf
              </span>
              Sustainable
            </Link>
            <Link
              className="text-[#111817] text-sm font-semibold hover:text-primary transition-colors"
              href="/contact"
            >
              Contact
            </Link>
          </nav>
        </div>

        <div className="flex flex-1 justify-end items-center gap-4">
          <div className="hidden md:flex w-full max-w-xs relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#618983]">
              search
            </span>
            <input
              className="w-full bg-[#f0f4f4] border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/50"
              placeholder="Search products..."
              type="text"
            />
          </div>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-[#f0f4f4] rounded-lg transition-colors">
              <span className="material-symbols-outlined">favorite</span>
            </button>
            <button className="p-2 hover:bg-[#f0f4f4] rounded-lg transition-colors relative">
              <span className="material-symbols-outlined">shopping_cart</span>
              <span className="absolute top-1 right-1 bg-primary text-[10px] font-bold px-1.5 rounded-full border-2 border-white">
                2
              </span>
            </button>

            {session ? (
              <Link href="/profile">
                <button className="p-2 hover:bg-[#f0f4f4] rounded-lg transition-colors">
                  <span className="material-symbols-outlined">
                    account_circle
                  </span>
                </button>
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
