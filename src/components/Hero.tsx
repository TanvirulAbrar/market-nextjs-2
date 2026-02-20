const Hero = () => {
  return (
    <section className="px-6 py-6">
      <div className="max-w-[1440px] mx-auto">
        <div
          className="relative h-[600px] rounded-xl overflow-hidden bg-cover bg-center flex items-center p-12 lg:p-24"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuBckFlTrMD2Zt4-S3IijBjfubb7AFeJQaVQsKD1_71raJvD1SRYOkvYJN7SGCW1PfeUCvJ8KGuiJNC4HuDryj3oK32K5dwuZm5Qt61ZFTR4bLeSY7YCjiAJpezmq_jIGUZCaZ1H787dIKbfwri8nufbE3XmZd3Mmw3MbuGxaiYkEwLAQl2YCGGJVwLvgtQf3I-Ig2YQ9RpheVscX7LvYiBlqaG2AY_Sln-mT8hlEUf4moBf5VJZMAQWYs56J9gNFnMvB5nd8o-61Jyi')`,
          }}
        >
          <div className="max-w-xl space-y-6">
            <span className="inline-block px-3 py-1 bg-primary text-[#111817] text-xs font-bold tracking-widest uppercase rounded">
              Summer 2024
            </span>
            <h2 className="text-5xl lg:text-7xl font-extrabold text-white leading-[1.1]">
              Elevate Your Everyday.
            </h2>
            <p className="text-lg text-white/90 max-w-md">
              Discover our curated selection of premium, sustainable goods for
              the modern lifestyle.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="bg-primary text-[#111817] px-8 py-4 rounded-lg font-bold hover:scale-105 transition-transform">
                Shop New Arrivals
              </button>
              <button className="bg-white/10 backdrop-blur text-white border border-white/20 px-8 py-4 rounded-lg font-bold hover:bg-white/20 transition-all">
                Explore Collections
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
