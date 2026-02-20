const PromotionalBanner = () => {
  return (
    <div className="mt-12 relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#10221f] to-[#1a3d38] p-8 md:p-12 text-white">
      <div className="relative z-10 max-w-md">
        <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">
          Sustainable Loyalty
        </span>
        <h2 className="text-3xl md:text-4xl font-black mb-4 leading-tight">
          Join the Green Revolution
        </h2>
        <p className="text-[#618983] mb-8 leading-relaxed">
          Sign up for our newsletter and get{" "}
          <span className="text-primary font-bold">10% off</span> your first
          sustainable purchase. Be the first to know about new drops.
        </p>
        <form className="flex flex-col sm:flex-row gap-3">
          <input
            className="flex-1 bg-white/10 border-white/20 rounded-lg py-3 px-4 focus:ring-primary focus:border-primary text-white"
            placeholder="Enter your email"
            type="email"
          />
          <button className="bg-primary text-[#111817] font-bold py-3 px-8 rounded-lg hover:brightness-110 transition-all">
            Subscribe
          </button>
        </form>
      </div>
      <div className="absolute top-0 right-0 w-1/3 h-full hidden md:block opacity-20 pointer-events-none">
        <span className="material-symbols-outlined text-[200px] absolute -top-10 -right-10 text-primary">
          energy_savings_leaf
        </span>
      </div>
    </div>
  );
};

export default PromotionalBanner;
