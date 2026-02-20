const CategoriesGrid = () => {
  const categories = [
    { icon: "apparel", name: "Fashion" },
    { icon: "chair", name: "Furniture" },
    { icon: "devices", name: "Tech" },
    { icon: "face_6", name: "Beauty" },
    { icon: "fitness_center", name: "Wellness" },
    { icon: "grid_view", name: "All" },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {categories.map((category, index) => (
            <a key={index} className="group text-center space-y-4" href="#">
              <div className="aspect-square rounded-full bg-[#f0f4f4] flex items-center justify-center group-hover:bg-primary/20 transition-colors overflow-hidden border-4 border-white shadow-sm">
                <span className="material-symbols-outlined text-4xl text-[#618983] group-hover:text-primary transition-colors">
                  {category.icon}
                </span>
              </div>
              <p className="font-bold text-sm uppercase tracking-wider">
                {category.name}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesGrid;
