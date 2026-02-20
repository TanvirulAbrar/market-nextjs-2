interface ProductCardProps {
  image: string;
  alt: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  title: string;
  price: string;
}

const ProductCard = ({
  image,
  alt,
  badge,
  rating,
  reviewCount,
  title,
  price,
}: ProductCardProps) => {
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(
          <span
            key={i}
            className="material-symbols-outlined text-sm fill-current"
          >
            star
          </span>,
        );
      } else if (i - 0.5 === rating) {
        stars.push(
          <span key={i} className="material-symbols-outlined text-sm">
            star_half
          </span>,
        );
      } else {
        stars.push(
          <span key={i} className="material-symbols-outlined text-sm">
            star
          </span>,
        );
      }
    }
    return stars;
  };

  return (
    <div className="product-card group bg-white rounded-xl overflow-hidden border border-[#e0e7e6] hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
      <div className="relative aspect-[4/5] overflow-hidden bg-background-light">
        <img
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={image}
          alt={alt}
        />
        {badge && (
          <div className="absolute top-4 left-4 bg-primary text-[#111817] text-[10px] font-bold px-2 py-1 rounded-full uppercase">
            {badge}
          </div>
        )}
        <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-black/20 to-transparent">
          <button className="add-to-cart-btn w-full bg-primary text-[#111817] font-bold py-3 rounded-lg flex items-center justify-center gap-2 hover:brightness-110">
            <span className="material-symbols-outlined">add_shopping_cart</span>
            Add to Cart
          </button>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-1 mb-2">
          <div className="flex text-amber-400">{renderStars(rating)}</div>
          <span className="text-[10px] text-[#618983] font-medium">
            ({reviewCount})
          </span>
        </div>
        <h3 className="font-bold text-[#111817] mb-1 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-lg font-black text-primary">{price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
