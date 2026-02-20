"use client";
import { useState } from "react";

export default function OrderConfirmation() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-['Inter',sans-serif] text-[#111817] min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <div className="flex h-full grow flex-col">
          <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5eaea] bg-white px-6 md:px-40 py-3 dark:bg-background-dark dark:border-slate-800">
            <div className="flex items-center gap-4 text-[#111817] dark:text-slate-100">
              <div className="size-6 text-primary">
                <svg
                  fill="none"
                  viewBox="0 0 48 48"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    clipRule="evenodd"
                    d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V44Z"
                    fill="currentColor"
                    fillRule="evenodd"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-bold leading-tight tracking-tight">
                ShopTeal
              </h2>
            </div>

            <div className="flex gap-3">
              <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f0f4f4] hover:bg-primary/20 transition-colors dark:bg-slate-800 dark:hover:bg-primary/30">
                <span className="material-symbols-outlined text-[#111817] dark:text-slate-100">
                  receipt
                </span>
              </button>
              <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f0f4f4] hover:bg-primary/20 transition-colors dark:bg-slate-800 dark:hover:bg-primary/30">
                <span className="material-symbols-outlined text-[#111817] dark:text-slate-100">
                  account_circle
                </span>
              </button>
            </div>
          </header>

          <main className="flex flex-1 justify-center py-8 px-4 md:px-10">
            <div className="flex flex-col max-w-[800px] w-full gap-6">
              <div className="flex flex-col items-center text-center py-6">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <span className="material-symbols-outlined !text-5xl font-bold">
                    check_circle
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-2 text-[#111817] dark:text-slate-100">
                  Order Confirmed!
                </h1>
                <p className="text-[#4a635f] text-lg max-w-md dark:text-slate-300">
                  Thank you for your order, Alex! We've sent a confirmation
                  email to <strong>alex.design@example.com</strong>.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2 rounded-xl border border-[#e5eaea] bg-white p-6 shadow-sm dark:bg-slate-900 dark:border-slate-700">
                  <p className="text-sm font-medium text-[#618983] uppercase tracking-wider dark:text-slate-400">
                    Order Number
                  </p>
                  <p className="text-xl font-bold text-[#111817] dark:text-slate-100">
                    #ORD-88291
                  </p>
                </div>
                <div className="flex flex-col gap-2 rounded-xl border border-[#e5eaea] bg-white p-6 shadow-sm dark:bg-slate-900 dark:border-slate-700">
                  <p className="text-sm font-medium text-[#618983] uppercase tracking-wider dark:text-slate-400">
                    Estimated Delivery
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">
                      local_shipping
                    </span>
                    <p className="text-xl font-bold text-[#111817] dark:text-slate-100">
                      Friday, Oct 27
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#e5eaea] bg-white shadow-sm overflow-hidden dark:bg-slate-900 dark:border-slate-700">
                <div className="border-b border-[#e5eaea] px-6 py-4 flex justify-between items-center bg-background-light/50 dark:bg-slate-800/50 dark:border-slate-700">
                  <h3 className="text-lg font-bold text-[#111817] dark:text-slate-100">
                    Items Purchased
                  </h3>
                  <button className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">
                      print
                    </span>
                    Print Receipt
                  </button>
                </div>

                <div className="divide-y divide-[#e5eaea] px-6 dark:divide-slate-700">
                  <div className="flex items-center gap-4 py-4">
                    <div
                      className="h-20 w-20 flex-shrink-0 rounded-lg bg-center bg-no-repeat bg-cover border border-[#e5eaea] dark:border-slate-700"
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAAGWppPbY81rgw2k5He3LucmzIZZGNJr9rOrhCdPbZGDy1o40_G-kdKHhGhQl72JecR0gIRA70nOHrrZoFFHmBsbjSd_5EJ2tilKXLvjNsl0JQhj94OkEhK-RvvQRSlBi_LRpxlApgraK61wbKo4X65s95hhuwlzfBu6AOpron-iw6IMReG7afYSglUuvMddU7PdjV7zN3abaUX-PVhwLG-ufzAhlAieXDts3z_42g7Rfz-kAoIrrkw7FUVJiVxPMFhhvtrlR-RsD0")',
                      }}
                    />
                    <div className="flex flex-1 flex-col">
                      <p className="font-bold text-[#111817] dark:text-slate-100">
                        ProRun X22 Performance Shoes
                      </p>
                      <p className="text-sm text-[#618983] dark:text-slate-400">
                        Size: 10.5 | Color: Crimson Red
                      </p>
                      <p className="text-sm text-[#111817] mt-1 dark:text-slate-300">
                        Qty: 1
                      </p>
                    </div>
                    <p className="font-bold text-[#111817] dark:text-slate-100">
                      $129.00
                    </p>
                  </div>

                  <div className="flex items-center gap-4 py-4">
                    <div
                      className="h-20 w-20 flex-shrink-0 rounded-lg bg-center bg-no-repeat bg-cover border border-[#e5eaea] dark:border-slate-700"
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBnJeWZPMhwllMUrAYDzGr0Ez4W3w4paCnm-i8US9vzx5ISFidheU_gMlyC2jXdn1rnT230CB3NNuMnVz4tDo1OcO4ykOEwNaiVw9v5vpO8slLYvrx7GCeHTbSINDWVh3SeXo0Y12mqXlhduaoyNlTNd9CQRRRvumG7O5D-8UYO21jd7UFYaXtNw4gWp2SOYse5rJYSH_VLr6i6ou9AemgsZ38WOxCBMVm_tAHI10TAhoZndY-x8qPeN8YyAgczOXNyeCBfmZz2kicO")',
                      }}
                    />
                    <div className="flex flex-1 flex-col">
                      <p className="font-bold text-[#111817] dark:text-slate-100">
                        Nordic Minimalist Watch
                      </p>
                      <p className="text-sm text-[#618983] dark:text-slate-400">
                        Silver Edition
                      </p>
                      <p className="text-sm text-[#111817] mt-1 dark:text-slate-300">
                        Qty: 1
                      </p>
                    </div>
                    <p className="font-bold text-[#111817] dark:text-slate-100">
                      $85.00
                    </p>
                  </div>
                </div>

                <div className="bg-background-light/30 px-6 py-6 border-t border-[#e5eaea] dark:bg-slate-800/30 dark:border-slate-700">
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between text-[#618983] dark:text-slate-400">
                      <span>Subtotal</span>
                      <span>$214.00</span>
                    </div>
                    <div className="flex justify-between text-[#618983] dark:text-slate-400">
                      <span>Shipping</span>
                      <span className="text-primary font-medium">Free</span>
                    </div>
                    <div className="flex justify-between text-[#618983] dark:text-slate-400">
                      <span>Tax</span>
                      <span>$18.19</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold text-[#111817] pt-2 border-t border-[#e5eaea] mt-2 dark:text-slate-100 dark:border-slate-700">
                      <span>Total</span>
                      <span>$232.19</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-4 rounded-xl border border-[#e5eaea] bg-white p-6 shadow-sm dark:bg-slate-900 dark:border-slate-700">
                  <div className="flex items-center gap-2 text-primary">
                    <span className="material-symbols-outlined">
                      location_on
                    </span>
                    <h4 className="font-bold text-[#111817] dark:text-slate-100">
                      Shipping Address
                    </h4>
                  </div>
                  <div className="text-[#4a635f] leading-relaxed dark:text-slate-300">
                    <p className="font-bold text-[#111817] dark:text-slate-100">
                      Alex Thompson
                    </p>
                    <p>123 Creative Lane, Suite 400</p>
                    <p>San Francisco, CA 94105</p>
                    <p>United States</p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 rounded-xl border border-[#e5eaea] bg-white p-6 shadow-sm dark:bg-slate-900 dark:border-slate-700">
                  <div className="flex items-center gap-2 text-primary">
                    <span className="material-symbols-outlined">
                      credit_card
                    </span>
                    <h4 className="font-bold text-[#111817] dark:text-slate-100">
                      Payment Method
                    </h4>
                  </div>
                  <div className="text-[#4a635f] leading-relaxed dark:text-slate-300">
                    <p className="font-bold text-[#111817] dark:text-slate-100">
                      Visa ending in 4242
                    </p>
                    <p>Expiry: 08/26</p>
                    <p>Billing same as shipping</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-4 mb-10">
                <button className="flex-1 flex items-center justify-center rounded-lg bg-primary h-14 px-8 text-[#111817] font-bold text-lg hover:brightness-105 active:scale-[0.98] transition-all dark:text-background-dark">
                  Continue Shopping
                </button>
                <button className="flex-1 flex items-center justify-center rounded-lg bg-[#f0f4f4] h-14 px-8 text-[#111817] font-bold text-lg hover:bg-primary/10 transition-all border border-transparent hover:border-primary/30 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-primary/20">
                  Track My Order
                </button>
              </div>

              <div className="text-center pb-10">
                <p className="text-[#618983] text-sm dark:text-slate-400">
                  Need help with your order?{" "}
                  <a
                    className="text-primary font-bold hover:underline"
                    href="#"
                  >
                    Contact Support
                  </a>{" "}
                  or visit our{" "}
                  <a
                    className="text-primary font-bold hover:underline"
                    href="#"
                  >
                    Help Center
                  </a>
                  .
                </p>
              </div>
            </div>
          </main>

          <footer className="bg-white border-t border-[#e5eaea] py-8 px-6 text-center dark:bg-background-dark dark:border-slate-800">
            <p className="text-[#618983] text-sm dark:text-slate-400">
              © 2023 ShopTeal Inc. All rights reserved.
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
