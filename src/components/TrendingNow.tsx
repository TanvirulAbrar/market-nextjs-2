const TrendingNow = () => {
  const products = [
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC8Y95zUhjmyeYDHJ8NYImt0n-moP7UkF8t3lkbxt-cLEfEUHKPRxTKhV1UDgFtBkSFWR0j__IoQz9ANtq9UhZA66RspeXzXh3Hc_nyZO8IZ-3qmtEvpG1RbroNX51k12N3-ffkDmEkyKGBQvfW_lB2VVxNcAjtFhnguWtKPrM9LcdOuQ97DUzQavAtdOsADEF-Gm8aA3wPwthnrdL5PIBfgxmdD6zukHYt7ZwDvUNE8ZA-r-ne2kKWVbLYkKRluxtksJbS78P9Iq8I",
      name: "Acoustic Pro Earbuds",
      price: "$149.00",
      badge: "#1 Best Seller",
    },
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCeha91oLjkothCkCCXYOgJJRxLjlsxQFSJE21HFw2yoBLQDaOmejOu-vgXbHmi2eNdrqo013N7b0asV5Q5hcRLcZE0hX2pzQC7VhkZ9SdYoZjjfaOnuId9Jg5rhw7DxLe6gkiDT1aNTH1Y_M23fpaBwbqDSFDS7ksEO687snok7YT-zpu3Thul73QSx-wBzf6vpHLFK8QVSi7XPgzRFYEn4rfJBwEkeV0mVXDeJDJkAISXu88Zk-PTozSXMMHWEOPXqm-i4p6v5ZQ1",
      name: "Hyper-Light Runners",
      price: "$120.00",
    },
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDQvpoX5ZWMCrI5XvJalkzEvOzD1mQQM4_vkRhhiaTchrvmgkGbVMOC6MZGShzqwbKsVpNLlptkxFcWlnNgfyFvEMIvdQru4hRwc-Vwkbr6s60-J03_IDA2FTOdg6NTV7dQeGlRTFJG0klIBN688xVJDyW_2CFi16XvaUEluKvgZDVl4jUmI0SwkO4PZX2ZGgSj8Kp3KIr33hKBBfKVB9gK_CWi85JVdk6yT4wXURnN0g24ek0zavJyQJ7ai_6R7fDXd36n_YXtp8u6",
      name: "Onyx Aviators",
      price: "$85.00",
    },
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBYiyv34WrDljZc0sisOAvHE212NStLhOCcWOt7vaxtE7n4vqAefqDU4ep-dCS84SSyf3CkoAoA9UhXtmhhLIwnUFT8fLqnQzC8jxgh5hZhBMTr34ncGs-Ap_aUlAQ3prhnB6maGJN0armzY8L-Str-RB5FV_84wYJ3dgarGMsE8vdp20ROPLoo2ymGxQTzeUnUmyF7KhZca8iFwU9IkTU7AAzfAGIIIdj3DtMSJ93MmScyvsY8GocobxeSFsdkiNK4779oNkTSqLts",
      name: "Lumina Revive Serum",
      price: "$95.00",
    },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-[2px] flex-1 bg-gray-100"></div>
          <h3 className="text-3xl font-extrabold px-4">Trending Now</h3>
          <div className="h-[2px] flex-1 bg-gray-100"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div key={index} className="group">
              <div className="aspect-square bg-white rounded-2xl overflow-hidden mb-4 relative shadow-sm">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  src={product.image}
                  alt={product.name}
                />
                {product.badge && (
                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur px-3 py-1 rounded text-[10px] font-extrabold uppercase tracking-tighter shadow-sm">
                    {product.badge}
                  </div>
                )}
              </div>
              <h4 className="font-bold">{product.name}</h4>
              <p className="text-sm text-[#618983]">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingNow;
