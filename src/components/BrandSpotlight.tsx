const BrandSpotlight = () => {
  const brands = [
    { name: "AURA", className: "text-2xl font-black italic tracking-tighter" },
    { name: "KINETIC", className: "text-2xl font-bold tracking-[0.2em]" },
    { name: "Modus.", className: "text-3xl font-serif" },
    { name: "ELEMENTS", className: "text-2xl font-black" },
    {
      name: "Solstice",
      className: "text-2xl font-light tracking-widest uppercase",
    },
  ];

  return (
    <section className="py-16 bg-white border-y border-[#e5eaea]">
      <div className="max-w-[1440px] mx-auto px-6">
        <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-[#618983] mb-12">
          Partners in Excellence
        </p>
        <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-24 opacity-40 grayscale">
          {brands.map((brand, index) => (
            <span key={index} className={brand.className}>
              {brand.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandSpotlight;
