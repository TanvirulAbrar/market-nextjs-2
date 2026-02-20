import React from "react";

const SidebarFilters = () => {
  return (
    <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-24 h-[calc(100vh-120px)] overflow-y-auto pr-4 custom-scrollbar">
      <div className="space-y-8">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4">
            Categories
          </h3>
          <div className="space-y-2">
            <label className="flex items-center gap-3 group cursor-pointer">
              <input
                defaultChecked
                className="w-4 h-4 rounded border-[#cedada] text-primary focus:ring-primary"
                type="checkbox"
              />
              <span className="text-sm text-[#111817] group-hover:text-primary transition-colors font-medium">
                All Apparel
              </span>
            </label>
            <label className="flex items-center gap-3 group cursor-pointer">
              <input
                className="w-4 h-4 rounded border-[#cedada] text-primary focus:ring-primary"
                type="checkbox"
              />
              <span className="text-sm text-[#618983] group-hover:text-primary transition-colors">
                Menswear
              </span>
            </label>
            <label className="flex items-center gap-3 group cursor-pointer">
              <input
                className="w-4 h-4 rounded border-[#cedada] text-primary focus:ring-primary"
                type="checkbox"
              />
              <span className="text-sm text-[#618983] group-hover:text-primary transition-colors">
                Womenswear
              </span>
            </label>
            <label className="flex items-center gap-3 group cursor-pointer">
              <input
                className="w-4 h-4 rounded border-[#cedada] text-primary focus:ring-primary"
                type="checkbox"
              />
              <span className="text-sm text-[#618983] group-hover:text-primary transition-colors">
                Accessories
              </span>
            </label>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4">
            Price Range
          </h3>
          <div className="space-y-4">
            <input
              className="w-full h-1.5 bg-[#f0f4f4] rounded-lg appearance-none cursor-pointer accent-primary"
              max="1000"
              min="0"
              type="range"
            />
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium px-2 py-1 bg-[#f0f4f4] rounded">
                $0
              </span>
              <span className="text-xs font-medium px-2 py-1 bg-[#f0f4f4] rounded">
                $1,000
              </span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4">
            Colors
          </h3>
          <div className="flex flex-wrap gap-2">
            <button className="w-6 h-6 rounded-full bg-black border-2 border-white ring-1 ring-black/10 hover:scale-110 transition-transform"></button>
            <button className="w-6 h-6 rounded-full bg-white border-2 border-white ring-1 ring-black/10 hover:scale-110 transition-transform"></button>
            <button className="w-6 h-6 rounded-full bg-primary border-2 border-white ring-1 ring-black/10 hover:scale-110 transition-transform ring-primary"></button>
            <button className="w-6 h-6 rounded-full bg-blue-500 border-2 border-white ring-1 ring-black/10 hover:scale-110 transition-transform"></button>
            <button className="w-6 h-6 rounded-full bg-amber-800 border-2 border-white ring-1 ring-black/10 hover:scale-110 transition-transform"></button>
            <button className="w-6 h-6 rounded-full bg-rose-400 border-2 border-white ring-1 ring-black/10 hover:scale-110 transition-transform"></button>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4">
            Size
          </h3>
          <div className="grid grid-cols-4 gap-2">
            <button className="text-xs font-bold py-2 border border-[#cedada] rounded hover:border-primary hover:text-primary transition-colors">
              XS
            </button>
            <button className="text-xs font-bold py-2 border border-primary text-primary bg-primary/10 rounded">
              S
            </button>
            <button className="text-xs font-bold py-2 border border-[#cedada] rounded hover:border-primary hover:text-primary transition-colors">
              M
            </button>
            <button className="text-xs font-bold py-2 border border-[#cedada] rounded hover:border-primary hover:text-primary transition-colors">
              L
            </button>
            <button className="text-xs font-bold py-2 border border-[#cedada] rounded hover:border-primary hover:text-primary transition-colors">
              XL
            </button>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold uppercase tracking-wider">
              Eco-Friendly
            </h3>
            <span className="material-symbols-outlined text-primary">
              energy_savings_leaf
            </span>
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-3 group cursor-pointer">
              <input
                className="w-4 h-4 rounded border-[#cedada] text-primary focus:ring-primary"
                type="checkbox"
              />
              <span className="text-sm text-[#618983] group-hover:text-primary transition-colors">
                Recycled Materials
              </span>
            </label>
            <label className="flex items-center gap-3 group cursor-pointer">
              <input
                className="w-4 h-4 rounded border-[#cedada] text-primary focus:ring-primary"
                type="checkbox"
              />
              <span className="text-sm text-[#618983] group-hover:text-primary transition-colors">
                Organic Cotton
              </span>
            </label>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SidebarFilters;
