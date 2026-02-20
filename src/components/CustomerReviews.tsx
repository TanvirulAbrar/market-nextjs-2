const CustomerReviews = () => {
  const reviews = [
    {
      text: "The quality of the linen bedding surpassed my expectations. It feels like a boutique hotel every night.",
      name: "James T.",
      verified: true,
    },
    {
      text: "Shipping was carbon neutral and plastic-free. I love supporting a marketplace that aligns with my values.",
      name: "Sarah M.",
      verified: true,
    },
    {
      text: "Excellent customer service when I needed to exchange a size. Fast, friendly, and efficient.",
      name: "David L.",
      verified: true,
    },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-3xl font-extrabold">The Community Voice</h3>
            <p className="text-[#618983]">
              Join 50,000+ happy customers living better with Lumina.
            </p>
            <div className="flex items-center gap-2">
              <div className="flex text-primary">
                <span className="material-symbols-outlined fill-1">star</span>
                <span className="material-symbols-outlined fill-1">star</span>
                <span className="material-symbols-outlined fill-1">star</span>
                <span className="material-symbols-outlined fill-1">star</span>
                <span className="material-symbols-outlined fill-1">star</span>
              </div>
              <span className="font-bold">4.9/5 Average</span>
            </div>
          </div>
          <div className="lg:col-span-3 grid md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm space-y-4 border border-gray-50"
              >
                <p className="italic text-sm leading-relaxed">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-gray-100"></div>
                  <div>
                    <p className="font-bold text-xs uppercase">{review.name}</p>
                    <p className="text-[10px] text-[#618983]">
                      Verified Purchase
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
