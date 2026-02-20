import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Checkout() {
  return (
    <div className="bg-background-light text-[#111817] antialiased">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-black mb-8">Checkout</h1>
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-xl border border-[#e0e7e6]">
              <h2 className="text-xl font-bold mb-6">Shipping Information</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <input className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary" type="text" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <input className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary" type="text" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary" type="email" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Address</label>
                  <input className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary" type="text" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">City</label>
                    <input className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary" type="text" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">State</label>
                    <input className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary" type="text" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">ZIP</label>
                    <input className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary" type="text" />
                  </div>
                </div>
              </form>
            </div>
            <div className="bg-white p-6 rounded-xl border border-[#e0e7e6]">
              <h2 className="text-xl font-bold mb-6">Payment Information</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Card Number</label>
                  <input className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary" type="text" placeholder="1234 5678 9012 3456" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Expiry Date</label>
                    <input className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary" type="text" placeholder="MM/YY" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">CVV</label>
                    <input className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary" type="text" placeholder="123" />
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-[#e0e7e6]">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Premium White Cotton T-Shirt</span>
                  <span>$35.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Luxe Tan Leather Tote Bag</span>
                  <span>$145.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Midnight Teal Winter Parka</span>
                  <span>$220.00</span>
                </div>
                <hr />
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>$400.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <hr />
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span>$400.00</span>
                </div>
              </div>
            </div>
            <button className="w-full bg-primary text-[#111817] font-bold py-4 rounded-lg hover:brightness-110">
              Place Order
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}