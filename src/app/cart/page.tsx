import Header from "@/components/Header";
import Footer from "@/components/Footer";

const cartItems = [
  {
    id: 1,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKZXCu2pHzbVK8YhTWVp84V_tTyenTUVcRjfpDD3lS4KY1qxaud9fErElbWtcoMrw1enoJyP37bUsAWCteW6TeQESziXaMKksh_t0g-3xS1sL3Ai_UXF0y5_c7Lxn0GNKGAvOYiganDv61Z-OSN3es89Oq3ezPc6MHSUmDqIb2vjOeVg1jyna3ell-xM5OzpjAZtc_fdIOuy2omUQLJo_pIkmjX3cwnrbWwqzF7SA5TktfBmR4hGThua0M_CfpvcGMGs64mTgPcUbg",
    title: "Premium White Cotton T-Shirt",
    price: 35.00,
    quantity: 1,
  },
  {
    id: 2,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCvuqTz707-rXm_NvKrsL6IXJrvOuFtZGTI6q8_R4XfQGe0ZnbKxEB1hVonWwRqzP-MnrPGYxHN-TCxM4Vxj7eiggoMqlvWxUHYZOyumsCi4IRt-T774KOilrgjsfDMuFMqRbWYJiNy_H1SHpWUPvAPEjP6z-DyJQakRHdw5lltLkBK8xz10BWoGHNYovWLn662eHuna8in9t8ea3-pcQegP-9ch0-nZB79BuBZEusqNqeBBZ4ERfd_-1GXVQVPu0203puICrzw6X6G",
    title: "Luxe Tan Leather Tote Bag",
    price: 145.00,
    quantity: 1,
  },
  {
    id: 3,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuATszEotCV9sV6BmF_epv-v8bS2Qk74pPFrLow7DD1gbYHEumWnNQwVMtS-vY6OIKCr5Kmf_IaXfGy2VR-8_U0KUhMmGBYFF_n6Q7OGq5SfS-8YFDkSB2cCrs2kVJreNgsttedyh3j3WT-GGUr-JLDkP0zpyR_sXEjO41T6P2OLqnoJ9ZQT9EADqHp3Wy78_LbAtHGQS_nFzRyVoEdsnm3sEjHCBgO-y0AQhYte_3vjWf8KLfj0F4_LLL7WU8L_3fWbG2-3TzSGBc03",
    title: "Midnight Teal Winter Parka",
    price: 220.00,
    quantity: 1,
  },
];

export default function Cart() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + shipping;

  return (
    <div className="bg-background-light text-[#111817] antialiased">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-black mb-8">Shopping Cart</h1>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-6 bg-white p-6 rounded-xl border border-[#e0e7e6]">
                <img className="w-24 h-24 object-cover rounded-lg" src={item.image} alt={item.title} />
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-primary font-bold text-xl">${item.price.toFixed(2)}</p>
                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center border border-[#e0e7e6] rounded-lg">
                      <button className="px-3 py-1 hover:bg-gray-100">-</button>
                      <span className="px-3 py-1 border-x border-[#e0e7e6]">{item.quantity}</span>
                      <button className="px-3 py-1 hover:bg-gray-100">+</button>
                    </div>
                    <button className="text-red-500 hover:text-red-700">Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white p-6 rounded-xl border border-[#e0e7e6] h-fit">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <hr />
              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button className="w-full bg-primary text-[#111817] font-bold py-4 rounded-lg mt-6 hover:brightness-110">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}