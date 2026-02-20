const BestSellers = () => {
  const products = [
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBZjItxGBU3wEWD-yqT83P5kjw8UvY2VqdFQvAbtxwP_xY9uKueW3HWggkcBpFY-p2-xtQrq9yVYESgJKyFgE_1V5WWKaWk-DBmsqjvtwR71Ag5qV6GvzeK8a7AXpg_2dLj_vxUpuwKWph-C3BpWoQFI4O46iW5x26OCHIPqNoQ-gfTTRLZSmRHb_Rv7v0TEypa-ut0lV8RrtO97wH1xsb75R7BHzyQP6gtETqd2nXWerU2upAuY27oUKGO_t0P3uFdAeJxy-ByC4MT",
      name: "Aura Table Lamp",
      price: "$125.00",
    },
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAc2HA_i8v2DO1sUFWTVE4QNse-gVdq9XI7OGp1NG1TyMJ4zjKRGY8-sthVGbJygmpK-2kGJ-c-qQzqK3NwzioHLglxjknELlgCxc2rrlfB18YcbK0LfqKW5X21WQF0Ve9BH7uHdWEZRkzv1n8iErK5hvVjORijhMwxBIPsKd_evaD4cpvDW1vwbpK93LsiFvEvdRiuDpDISrEWkV_xBaOx_mwiE2yg-gTjmq5Sn_ZYbmo6Y7ytosjMJu2k6HmfIIiyMkZ1gqDe6GoH",
      name: "Cloud Bath Set",
      price: "$90.00",
    },
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDlvhKaGDzvm7OKn_GxhmC3iprsJZf90_YeRJDZYNZRHRcMi6ZOVjxVmB7WnSWxfkcuocEVDBnFokH4FBVUrx42vAd-ljhiNtaPXSJgLUuV9le3w9z1r1k7YhV6XxFkqfiYqJMg6D_y_u7z4lCTMB0BxTOIebqjYw9CH4BFCh-5OJE6ZkfpG7SMT6rolUAVCY19RFsEaVsNVnJgRMlRHJM-fdwB_Xw94L1mw_P66HM8RAZYIVYR8emIHuBj931JhsBpDBBJnBGD9_F5",
      name: "Modus Office Chair",
      price: "$450.00",
    },
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuApRqvCKdiIeGkvoLVyo4dxyssgW8BAnv1fDD_4ku4LTFILouMBlnoWkVipObBF1Hn2E7t5Wj8mpBz5KMc_WOPcRVdqjFutcocIOAsgwp1UuAv8a8qIOh1vD1eNdXmID_luYXrflTL7hJYj6fhRjbhaUNp4bEnJBFhvyzfkeiu7Y7zi-jrtzqHy564KOQ8h7vO3xP1wCYzDtXgyTH5JPMg31hX4Ril8oDkK_k8osrM9g0qi0GhyTzZAfSEJTUXATExuu3Ft2fVsIl5p",
      name: "Vista Sunglasses",
      price: "$110.00",
    },
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBjwfr-4QE5tQaKOsKEq5g4Lp327RvUwuaqTlO0wIlaXP3Nrm4k4DnYL1GNFfjW9C7PjzBOOkl4ZGfICTljR0mKt4tumeYjR-YDqkxG6bmd-Vqm0vpnhZ5Kov189qbJeYG8iP-9HyydjbEtTy9yYrTbeRs22rvGq30lFOGzv0JmIwWqlwlQPkmcdb2reXjNDLQ-JySP6Q5Q40QnEh8UAjSVgWobdCCyy5ES9tC77J0MkfNSyaFiJ1J88VfmSHbYzfyNzn8_HPn2UpQn",
      name: "Botanical Essence",
      price: "$55.00",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <h3 className="text-3xl font-extrabold">Best Sellers</h3>
          <div className="flex gap-2">
            <button className="size-10 border border-gray-200 rounded-full flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="size-10 border border-gray-200 rounded-full flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {products.map((product, index) => (
            <div key={index} className="space-y-3 group">
              <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden relative">
                <img
                  className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:opacity-100 transition-opacity"
                  src={product.image}
                  alt={product.name}
                />
              </div>
              <p className="font-bold text-sm">{product.name}</p>
              <p className="text-xs text-[#618983]">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
