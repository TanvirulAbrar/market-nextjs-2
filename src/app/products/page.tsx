import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SidebarFilters from "@/components/SidebarFilters";
import ProductCard from "@/components/ProductCard";
import PromotionalBanner from "@/components/PromotionalBanner";
import Link from "next/link";

const ProductsPage = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#111817]">
      <Header />
      <main className="max-w-[1440px] mx-auto px-4 md:px-10 py-6">
        <nav className="flex items-center gap-2 text-sm text-[#618983] mb-6">
          <Link className="hover:text-primary" href="/">
            Home
          </Link>
          <span className="material-symbols-outlined text-xs">
            chevron_right
          </span>
          <Link className="hover:text-primary" href="/products">
            Shop
          </Link>
          <span className="material-symbols-outlined text-xs">
            chevron_right
          </span>
          <span className="text-[#111817] font-medium">Fashion</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">Fashion</h1>
            <p className="text-[#618983]">
              Showing{" "}
              <span className="text-[#111817] font-semibold">1,240</span>{" "}
              eco-friendly items
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex border border-[#e0e7e6] rounded-lg p-1 bg-white">
              <button className="p-1.5 bg-[#f0f4f4] rounded-md">
                <span className="material-symbols-outlined text-lg">
                  grid_view
                </span>
              </button>
              <button className="p-1.5 hover:bg-[#f0f4f4] rounded-md">
                <span className="material-symbols-outlined text-lg">
                  view_list
                </span>
              </button>
            </div>
            <div className="relative group">
              <button className="flex items-center gap-2 bg-white border border-[#e0e7e6] px-4 py-2 rounded-lg text-sm font-semibold hover:border-primary transition-colors">
                Sort: Featured
                <span className="material-symbols-outlined">expand_more</span>
              </button>
            </div>
          </div>
        </div>
        <div className="flex gap-10">
          <SidebarFilters />

          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  image={product.image}
                  alt={product.alt}
                  badge={product.badge}
                  rating={product.rating}
                  reviewCount={product.reviewCount}
                  title={product.title}
                  price={product.price}
                />
              ))}
            </div>
            <PromotionalBanner />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default ProductsPage;
