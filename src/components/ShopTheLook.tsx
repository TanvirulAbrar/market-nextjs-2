const ShopTheLook = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative group cursor-pointer">
            <img
              className="rounded-2xl shadow-2xl w-full h-[700px] object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOmTNJ9zZstAiy__DrVHb64enmru4osI-ZEunwGohPzXoqeokOTTY9P-GdW0JQ2g68I52y5MgVucZlUIDONLvFYbdu_kJcjpRGH462oj5BSFDpcsNAl763fhmN8oaZ7t8krV8JWIPYrlcCIeS-BtqvGdmSI4XCrBNOKF1RDk4HKYgA8wiEViSWTxmVCGp10i8x2yLd0ssuiDEXXNMo4sUpNrNO6CyNNwyKw9VSdDTu85_t3-lo7oy0m00_0b9A_IBSq7804S8EHZ9t"
              alt="Editorial lifestyle shot of a modern living room"
            />

            <div className="absolute top-1/4 left-1/3 group/dot">
              <div className="size-6 bg-primary rounded-full flex items-center justify-center animate-pulse">
                <div className="size-2 bg-[#111817] rounded-full"></div>
              </div>
              <div className="absolute left-8 -top-4 bg-white p-3 rounded-lg shadow-xl w-40 opacity-0 group-hover/dot:opacity-100 transition-opacity">
                <p className="text-xs font-bold">Velvet Lounge Chair</p>
                <p className="text-primary font-bold text-sm">$899</p>
              </div>
            </div>
            <div className="absolute top-1/2 right-1/4 group/dot">
              <div className="size-6 bg-primary rounded-full flex items-center justify-center animate-pulse">
                <div className="size-2 bg-[#111817] rounded-full"></div>
              </div>
              <div className="absolute right-8 -top-4 bg-white p-3 rounded-lg shadow-xl w-40 opacity-0 group-hover/dot:opacity-100 transition-opacity">
                <p className="text-xs font-bold">Ceramic Table Lamp</p>
                <p className="text-primary font-bold text-sm">$245</p>
              </div>
            </div>
            <div className="absolute bottom-1/4 left-1/2 group/dot">
              <div className="size-6 bg-primary rounded-full flex items-center justify-center animate-pulse">
                <div className="size-2 bg-[#111817] rounded-full"></div>
              </div>
              <div className="absolute left-8 -top-4 bg-white p-3 rounded-lg shadow-xl w-40 opacity-0 group-hover/dot:opacity-100 transition-opacity">
                <p className="text-xs font-bold">Wool Area Rug</p>
                <p className="text-primary font-bold text-sm">$320</p>
              </div>
            </div>
          </div>
          <div className="space-y-8 lg:pl-12">
            <div className="space-y-4">
              <h3 className="text-4xl font-extrabold leading-tight">
                The Sculptural <br /> Living Space
              </h3>
              <p className="text-lg text-[#618983]">
                Curate a sanctuary with our latest interior collection. Focus on
                organic textures, bold silhouettes, and sustainable materials.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-xl border border-[#e5eaea] hover:border-primary transition-colors cursor-pointer flex gap-4 items-center">
                <div className="size-16 bg-gray-100 rounded-lg shrink-0"></div>
                <div>
                  <p className="text-sm font-bold">Wool Throw</p>
                  <p className="text-xs text-primary">$120</p>
                </div>
              </div>
              <div className="p-4 bg-white rounded-xl border border-[#e5eaea] hover:border-primary transition-colors cursor-pointer flex gap-4 items-center">
                <div className="size-16 bg-gray-100 rounded-lg shrink-0"></div>
                <div>
                  <p className="text-sm font-bold">Marble Tray</p>
                  <p className="text-xs text-primary">$45</p>
                </div>
              </div>
            </div>
            <button className="w-full py-4 border-2 border-[#111817] rounded-lg font-extrabold hover:bg-[#111817] hover:text-white transition-colors">
              Shop the Full Look
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopTheLook;
