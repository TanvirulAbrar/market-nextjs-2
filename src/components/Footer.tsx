const Footer = () => {
  return (
    <footer className="bg-white border-t border-[#e0e7e6] mt-20 pt-16 pb-8 px-4 md:px-10">
      <div className="max-w-[1440px] mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
        <div className="col-span-2 lg:col-span-2">
          <div className="flex items-center gap-2 text-[#111817] mb-6">
            <span className="material-symbols-outlined text-primary text-3xl">
              eco
            </span>
            <h2 className="text-[#111817] text-xl font-extrabold tracking-tight">
              Marketplace
            </h2>
          </div>
          <p className="text-[#618983] text-sm leading-relaxed mb-6 max-w-xs">
            The world's first truly sustainable multi-category marketplace. Shop
            with a conscience and make every purchase count for the planet.
          </p>
          <div className="flex gap-4">
            <a
              className="w-10 h-10 rounded-full bg-[#f0f4f4] flex items-center justify-center hover:bg-primary transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined text-xl">public</span>
            </a>
            <a
              className="w-10 h-10 rounded-full bg-[#f0f4f4] flex items-center justify-center hover:bg-primary transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined text-xl">camera</span>
            </a>
            <a
              className="w-10 h-10 rounded-full bg-[#f0f4f4] flex items-center justify-center hover:bg-primary transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined text-xl">share</span>
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-6">
            Shop
          </h4>
          <ul className="space-y-4 text-sm text-[#618983]">
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                New Arrivals
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Sustainable Fashion
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Eco-Electronics
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Organic Home
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-6">
            Support
          </h4>
          <ul className="space-y-4 text-sm text-[#618983]">
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Shipping Policy
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Returns &amp; Refunds
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Help Center
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-6">
            Company
          </h4>
          <ul className="space-y-4 text-sm text-[#618983]">
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Our Mission
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Sustainability Report
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Careers
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto border-t border-[#f0f4f4] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-[#618983]">
          © 2024 Marketplace Inc. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-xl text-[#618983]">
          <span className="material-symbols-outlined">payments</span>
          <span className="material-symbols-outlined">credit_card</span>
          <span className="material-symbols-outlined">
            account_balance_wallet
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
