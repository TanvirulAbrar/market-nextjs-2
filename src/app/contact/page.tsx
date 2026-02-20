import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Contact() {
  return (
    <div className="bg-background-light text-[#111817] antialiased">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black mb-4">Get in Touch</h1>
          <p className="text-xl text-[#618983] max-w-2xl mx-auto">
            Have questions about our products or sustainability mission? We'd
            love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">
                      location_on
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Address</h3>
                    <p className="text-[#618983]">
                      123 Sustainable Street
                      <br />
                      Eco City, EC 12345
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">
                      phone
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <p className="text-[#618983]">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">
                      email
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-[#618983]">hello@luminamarket.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6">Business Hours</h2>
              <div className="space-y-2 text-[#618983]">
                <p>Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                <p>Saturday: 10:00 AM - 4:00 PM EST</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl border border-[#e0e7e6]">
            <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    First Name
                  </label>
                  <input
                    className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary"
                    type="text"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Last Name
                  </label>
                  <input
                    className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary"
                    type="text"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary"
                  type="email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Subject
                </label>
                <select className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary">
                  <option>General Inquiry</option>
                  <option>Order Support</option>
                  <option>Product Questions</option>
                  <option>Partnership Opportunities</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  className="w-full border border-[#e0e7e6] rounded-lg px-4 py-3 focus:ring-primary focus:border-primary h-32 resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button
                className="w-full bg-primary text-[#111817] font-bold py-3 rounded-lg hover:brightness-110 transition-all"
                type="submit"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
