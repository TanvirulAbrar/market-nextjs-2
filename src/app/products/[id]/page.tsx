import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ProductDetail() {
  return (
    <div className="bg-background-light text-[#111817] antialiased">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <img
              className="w-full rounded-xl"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDH_EskeMsBgV1PG9kv3XBfOXiGl82yUrQqN1LmEHUaXnqR2fDfGVs706aI6bDqpgBLD1Kem-1UzMBFL27LTxF_OPtjdK3IbblQBjZKFE7FEC-VAJJXrWzokA_IaeYi0A_2NqOqzH1Nvtk6pEI2uaqMc9go6wa7BnSOQivtCT5E_Mjf6Q04WYnRx2jRjL6eJVWMsEudZN69fSN-l2NXtfZRSclE4hHHIUYa8vZQ5Y7i3OFO1KvGv_u6bXYmSHzMtK5PiBJ7770N9EcT"
              alt="Eco-Friendly All-Weather Jacket"
            />
            <div className="grid grid-cols-4 gap-4">
              <img className="rounded-lg border-2 border-primary" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDH_EskeMsBgV1PG9kv3XBfOXiGl82yUrQqN1LmEHUaXnqR2fDfGVs706aI6bDqpgBLD1Kem-1UzMBFL27LTxF_OPtjdK3IbblQBjZKFE7FEC-VAJJXrWzokA_IaeYi0A_2NqOqzH1Nvtk6pEI2uaqMc9go6wa7BnSOQivtCT5E_Mjf6Q04WYnRx2jRjL6eJVWMsEudZN69fSN-l2NXtfZRSclE4hHHIUYa8vZQ5Y7i3OFO1KvGv_u6bXYmSHzMtK5PiBJ7770N9EcT" alt="View 1" />
              <img className="rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3w-11l22SWe0Ijq4z4RfKuZfbD6lD_UvCvxdHCevtw9_kHbMrAGJ68GjIJh2031WhHylCp22LSo_O0TCLPNmFC0ZKGA0kWEGzQ4YVMKPVVQVFvugv3i1v0jrDNpgxQW38cP4xAVKJCiC20GkesUKIPDsHJvhU8uZYwullj4WfrpjYO__NxI0QVeB03eKFFCTGjLQ-HPxkQmbpFFPto6g5MlE3w55vcyrEEbCXcgSEwy4DMcBrmg7avW0Pl7KbRAaRcnFzlHc5Ygs9" alt="View 2" />
              <img className="rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBL0voQNQ1gw-RKkkUg82i68FmiSXg3JCHWHEnEj_RS23sYG-FSSOFBYkNmDm4ppN7fdqcAjTIj3ohabzMzNvRTcMIPXANLfIkxL2nMREqdrqTm4ZBBgwRxEnLlQPTqV1r22utzcTljAcY3Z9lJuJiHlHyADTBgbYCtB_L_2Vdj4AVYx9CdQcBCYO7wd1adEn4XB0P7or-2jB-y01RIhKh9LTT0Byp1moNjemrQb5n2hy4JWc6y_9F3qVvUM1iCuJXV0LdgwWEtn5o" alt="View 3" />
              <img className="rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8Y95zUhjmyeYDHJ8NYImt0n-moP7UkF8t3lkbxt-cLEfEUHKPRxTKhV1UDgFtBkSFWR0j__IoQz9ANtq9UhZA66RspeXzXh3Hc_nyZO8IZ-3qmtEvpG1RbroNX51k12N3-ffkDmEkyKGBQvfW_lB2VVxNcAjtFhnguWtKPrM9LcdOuQ97DUzQavAtdOsADEF-Gm8aA3wPwthnrdL5PIBfgxmdD6zukHYt7ZwDvUNE8ZA-r-ne2kKWVbLYkKRluxtksJbS78P9Iq8I" alt="View 4" />
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <span className="text-primary font-bold tracking-widest uppercase text-xs">Eco-Friendly</span>
              <h1 className="text-4xl font-black mt-2 mb-4">Eco-Friendly All-Weather Jacket</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-amber-400">
                  <span className="material-symbols-outlined">star</span>
                  <span className="material-symbols-outlined">star</span>
                  <span className="material-symbols-outlined">star</span>
                  <span className="material-symbols-outlined">star</span>
                  <span className="material-symbols-outlined">star_half</span>
                </div>
                <span className="text-sm text-[#618983]">(124 reviews)</span>
              </div>
              <p className="text-2xl font-black text-primary mb-6">$180.00</p>
              <p className="text-[#618983] mb-6">Experience ultimate comfort and sustainability with our eco-friendly all-weather jacket. Made from recycled materials, this jacket provides superior protection against the elements while being kind to the planet.</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Size</label>
                <div className="flex gap-2">
                  <button className="px-4 py-2 border border-[#e0e7e6] rounded-lg hover:border-primary">S</button>
                  <button className="px-4 py-2 border border-primary rounded-lg bg-primary text-[#111817]">M</button>
                  <button className="px-4 py-2 border border-[#e0e7e6] rounded-lg hover:border-primary">L</button>
                  <button className="px-4 py-2 border border-[#e0e7e6] rounded-lg hover:border-primary">XL</button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Color</label>
                <div className="flex gap-2">
                  <button className="w-8 h-8 rounded-full bg-black border-2 border-white ring-1 ring-black/10"></button>
                  <button className="w-8 h-8 rounded-full bg-primary border-2 border-white ring-1 ring-primary"></button>
                  <button className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white ring-1 ring-black/10"></button>
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center border border-[#e0e7e6] rounded-lg">
                <button className="px-3 py-3 hover:bg-gray-100">-</button>
                <span className="px-4 py-3 border-x border-[#e0e7e6]">1</span>
                <button className="px-3 py-3 hover:bg-gray-100">+</button>
              </div>
              <button className="flex-1 bg-primary text-[#111817] font-bold py-3 rounded-lg hover:brightness-110">
                Add to Cart - $180.00
              </button>
            </div>
            <div className="border-t pt-6">
              <h3 className="font-bold mb-4">Product Details</h3>
              <ul className="space-y-2 text-[#618983]">
                <li>• 100% recycled polyester</li>
                <li>• Waterproof and windproof</li>
                <li>• Eco-friendly dyes</li>
                <li>• Machine washable</li>
                <li>• Carbon neutral shipping</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}