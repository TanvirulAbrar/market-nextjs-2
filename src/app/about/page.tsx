import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <div className="bg-background-light text-[#111817] antialiased">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black mb-4">About Lumina Market</h1>
          <p className="text-xl text-[#618983] max-w-2xl mx-auto">
            We're on a mission to make sustainable shopping accessible,
            beautiful, and impactful for everyone.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-bold mb-6">Our Story</h2>
            <p className="text-[#618983] mb-4">
              Founded in 2024, Lumina Market began as a small online boutique
              focused on eco-friendly fashion. What started as a passion project
              has grown into a comprehensive marketplace for sustainable goods.
            </p>
            <p className="text-[#618983] mb-4">
              We believe that conscious consumerism shouldn't compromise on
              style, quality, or convenience. Every product in our marketplace
              is carefully curated to meet our high standards for sustainability
              and ethics.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-6">Our Values</h2>
            <ul className="space-y-3 text-[#618983]">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary mt-0.5">
                  eco
                </span>
                <span>
                  <strong>Sustainability:</strong> Every product meets our
                  rigorous environmental standards
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary mt-0.5">
                  diversity_3
                </span>
                <span>
                  <strong>Ethical Sourcing:</strong> Fair wages and safe working
                  conditions for all artisans
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary mt-0.5">
                  recycling
                </span>
                <span>
                  <strong>Circular Economy:</strong> Promoting reuse, recycling,
                  and responsible consumption
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary mt-0.5">
                  local_shipping
                </span>
                <span>
                  <strong>Carbon Neutral:</strong> Committed to net-zero
                  emissions across our operations
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl border border-[#e0e7e6] text-center">
          <h2 className="text-2xl font-bold mb-4">Join Our Mission</h2>
          <p className="text-[#618983] mb-6 max-w-2xl mx-auto">
            Every purchase you make helps support sustainable businesses and
            reduces environmental impact. Together, we can create a better
            future for our planet.
          </p>
          <a
            href="/products"
            className="inline-block bg-primary text-[#111817] font-bold py-3 px-8 rounded-lg hover:brightness-110 transition-all"
          >
            Shop Sustainable
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
