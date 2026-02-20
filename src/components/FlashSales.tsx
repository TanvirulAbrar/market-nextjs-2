const FlashSales = () => {
  const products = [
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDd8DiQ1jrxvtpqfTA_0v6bjmxeqOwUdA4qhpHlyJZ3BM_lCIgRYqKvgfD73TbD0f0kPjCMGkrXqIIRp17umDCE0WKYTGCqcY7mzGQcWgx3ftHE17V2BDbkEItkRbP3H0ibnV9PN8r-xGGLqzvL9UOs92Ykupka_j3tZILGtoQ2U6VT48Q-0ioCAD6_KDn8-aNa6Ca-W9oXcqx7jVJowNC-3eCIskJhfixk5GfacNhQvmcoxIWqbGgC31OXdG04_-dO-RoPS2OlrKZP",
      brand: "Lumina Fashion",
      name: "Organic Cotton Trench",
      price: "$245.00",
      hasWishlist: true,
      hasQuickView: true,
    },
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAlAG_9CO542S6Us3CfxxG9Ek32J5XG5T1TY-4AB61QVBiACpK3U2M_AjM3McUuOsEfOBQ3U3lmWrzPfkCpV3BXXeLmQZHvgHwQw4SQyc32pBy01t7MwGqXnbQ55oRVii5Zf6d3b2mYT51C9Fz3KzE2dLAOdg-iWY1s2ycBio4hbE164L8pSr4olFNWpgs8aWlSrA8P1qmvVb06iFumugIPI1okXqutTVHVhgWPQHTLwMCQL3_Pt0dTHy0wFmdqwbq65KA76e4Fhzvs",
      brand: "Tech Edit",
      name: "Minimalist Pro Watch",
      price: "$189.00",
      originalPrice: "$299.00",
      isSale: true,
    },
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDBmNLAgtMThNPaDg3wJNhxaKmEh-3bpWI-f1evJN1O5DrCzqAIIirv43RGV4chrJWik0NC0PiPx0E7j1MY2sqKVJL4REsM8a3XGXs1b46rlOvRkijOQl6jQ0f7tD3AZrJeQ9GwvgQuzJelBK24NpHxPiNcKO5_OA0AA1iR3ldeQskKYiluhhdhjCHwDdyfjtFyYwdxq6KAoeMduVi6Xfy9VLQGGQJSqzv-n5phN3tHgPQpQRIOyo75YKQrRjUOhw6MR_Skb27UKxBG",
      brand: "Home Studio",
      name: "Handcrafted Terra Vase",
      price: "$68.00",
    },
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCu_skWQxaG7r9w_b4TCdD9W766C4v95XesHl0gZOhtye_m2I2WTr0D7-dhM2voqwTq4IUx8V1oVBsBHxc1BiNF3adPURahcWnX8_ZFPpG6P435BlQJDc-h2n9YavLS0Ymcl8UTXMLmk-b1bLzk7CpdTfXhZqGP-1HJ4UwdSpjBJWHvjgrMRrs04qnIQCjSP6gD2W_tENQWxiorRQvptmF36ZAxlYw_ZFSG5nHPDRo9nPpfq_e_DAoNPC-mnOgLynVflWCgnAQfIqqA",
      brand: "Travel Essentials",
      name: "Leather Weekender",
      price: "$340.00",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div className="space-y-2">
            <h3 className="text-3xl font-extrabold">New Arrivals</h3>
            <p className="text-[#618983]">
              Fresh additions to our curated inventory.
            </p>
          </div>
          <a
            className="text-sm font-bold border-b-2 border-primary pb-1"
            href="#"
          >
            View All
          </a>
        </div>
        <div className="flex gap-6 overflow-x-auto no-scrollbar pb-8">
          {products.map((product, index) => (
            <div key={index} className="min-w-[280px] group">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-4">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src={product.image}
                  alt={product.name}
                />
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  {product.isSale && (
                    <span className="bg-primary px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                      Sale
                    </span>
                  )}
                  {product.hasWishlist && (
                    <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="size-10 bg-white rounded-full flex items-center justify-center shadow-lg">
                        <span className="material-symbols-outlined text-sm">
                          favorite
                        </span>
                      </button>
                      <button className="size-10 bg-white rounded-full flex items-center justify-center shadow-lg">
                        <span className="material-symbols-outlined text-sm">
                          visibility
                        </span>
                      </button>
                    </div>
                  )}
                </div>
                <button className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur py-3 rounded-lg font-bold text-xs uppercase tracking-widest translate-y-12 group-hover:translate-y-0 transition-transform">
                  Quick Add
                </button>
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase text-[#618983] font-bold">
                  {product.brand}
                </p>
                <h4 className="font-bold">{product.name}</h4>
                <p className="text-primary font-bold">
                  {product.price}
                  {product.originalPrice && (
                    <span className="text-[#618983] line-through text-sm font-normal ml-2">
                      {product.originalPrice}
                    </span>
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlashSales;
