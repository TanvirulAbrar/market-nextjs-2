import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Profile() {
  return (
    <div className="bg-background-light text-[#111817] antialiased">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-black mb-8">My Profile</h1>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl border border-[#e0e7e6]">
              <div className="text-center">
                <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-white text-3xl">person</span>
                </div>
                <h2 className="text-xl font-bold">John Doe</h2>
                <p className="text-[#618983]">john@example.com</p>
              </div>
              <div className="mt-6 space-y-2">
                <button className="w-full text-left px-4 py-2 hover:bg-gray-50 rounded-lg">Account Settings</button>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-50 rounded-lg">Order History</button>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-50 rounded-lg">Wishlist</button>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-50 rounded-lg text-red-500">Sign Out</button>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-[#e0e7e6]">
              <h3 className="text-xl font-bold mb-4">Recent Orders</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 border border-[#e0e7e6] rounded-lg">
                  <img className="w-16 h-16 object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKZXCu2pHzbVK8YhTWVp84V_tTyenTUVcRjfpDD3lS4KY1qxaud9fErElbWtcoMrw1enoJyP37bUsAWCteW6TeQESziXaMKksh_t0g-3xS1sL3Ai_UXF0y5_c7Lxn0GNKGAvOYiganDv61Z-OSN3es89Oq3ezPc6MHSUmDqIb2vjOeVg1jyna3ell-xM5OzpjAZtc_fdIOuy2omUQLJo_pIkmjX3cwnrbWwqzF7SA5TktfBmR4hGThua0M_CfpvcGMGs64mTgPcUbg" alt="Order item" />
                  <div className="flex-1">
                    <h4 className="font-bold">Premium White Cotton T-Shirt</h4>
                    <p className="text-[#618983] text-sm">Order #12345 • Delivered</p>
                  </div>
                  <span className="text-primary font-bold">$35.00</span>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-[#e0e7e6]">
              <h3 className="text-xl font-bold mb-4">Account Information</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <input className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary" defaultValue="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <input className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary" defaultValue="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary" defaultValue="john@example.com" />
                </div>
                <button className="bg-primary text-[#111817] font-bold py-3 px-6 rounded-lg hover:brightness-110">
                  Save Changes
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}