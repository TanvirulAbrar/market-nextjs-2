const Sustainability = () => {
  const missions = [
    {
      icon: "eco",
      title: "Ethical Sourcing",
      description:
        "We partner exclusively with artisans and manufacturers who guarantee fair wages and safe working conditions.",
    },
    {
      icon: "inventory_2",
      title: "Plastic-Free Shipping",
      description:
        "Every order is shipped in 100% compostable or recyclable packaging to minimize our carbon footprint.",
    },
    {
      icon: "recycling",
      title: "Circular Lifecycle",
      description:
        "Join our buy-back program for select tech and fashion items, ensuring products never end up in landfills.",
    },
  ];

  return (
    <section className="py-20 bg-background-dark text-white overflow-hidden relative">
      <div className="absolute -right-20 -top-20 size-96 bg-primary/20 blur-3xl rounded-full"></div>
      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <h3 className="text-3xl font-extrabold text-primary">
            Consciously Curated
          </h3>
          <p className="text-white/70">
            Our commitment to the planet is woven into every product we select
            for Lumina Market.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {missions.map((mission, index) => (
            <div key={index} className="text-center space-y-4">
              <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="material-symbols-outlined text-primary text-4xl">
                  {mission.icon}
                </span>
              </div>
              <h4 className="text-xl font-bold">{mission.title}</h4>
              <p className="text-white/60 text-sm leading-relaxed">
                {mission.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sustainability;
