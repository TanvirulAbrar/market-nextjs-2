const NewsletterSubscription = () => {
  return (
    <section className="py-20 bg-primary/20">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="bg-white rounded-3xl p-12 lg:p-20 text-center space-y-8 shadow-xl">
          <h3 className="text-4xl lg:text-5xl font-black">
            Join the Inner Circle
          </h3>
          <p className="text-[#618983] max-w-xl mx-auto text-lg">
            Receive exclusive early access to drops, sustainable lifestyle tips,
            and 15% off your first order.
          </p>
          <form className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto pt-4">
            <input
              className="flex-1 rounded-xl border-[#e5eaea] py-4 px-6 focus:ring-primary focus:border-primary transition-all"
              placeholder="Enter your email address"
              type="email"
            />
            <button
              className="bg-[#111817] text-white px-10 py-4 rounded-xl font-bold hover:bg-primary hover:text-[#111817] transition-all uppercase tracking-widest text-sm"
              type="submit"
            >
              Subscribe
            </button>
          </form>
          <p className="text-[10px] text-[#618983] uppercase tracking-[0.2em]">
            Privacy guaranteed. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSubscription;
