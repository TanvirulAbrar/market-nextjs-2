const CuratedCollections = () => {
  const collections = [
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCDYOMCxglBWP_0XnQBWCFN8kD3bIEPXKESMxEOQhbpKcl0KD8NRlNCIIa6c4t45Q65NSFEk8g09YMDYffvW29cNx_8NOdlhvoALhFH-URvPMR_vnZAVT-SN4yq0H2uFL3ePBwO7KMK4Qf_-SM0RqSWDKyJvMkzDIcZHSbtOXYZ5-I_EzazAdwZnoyh5O-qSAn1SUfQ5ANTRYo8d6uplxR4pe8I-It_CaZpe8e0Uv6XckQ8VdluIOe6qu2QYHjSZ86bJO2Vpzt6GJbU",
      title: "Smart Living",
      subtitle: "The Future of Home",
      buttonText: "Explore Collection",
    },
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBIwizKKKwXiqc4qlcTkGz2lM6gZoPIrH0V-hbT_BPZDQE9ERc7XvU38Sr6d8eGXfmt4XNtmNko5G93fXjAuEFY3OFb2U00lbqmJUxux8l1RUUKNrxImunsMxfF-AwPKCm1s8sgawEMywUKhlB3qUdLgnRhLCzYIAfA3Z5cfHtH7CWmsErsFJyuIUcqmKinhnVlpLYwbltDWGQw8LeA_l4NKzbX6gFla-Lkdy5cO6CnL1_Ydq-q1pdUN_GpA8_Pn-ntBxgcd7I-ab9S",
      title: "Organic Textures",
      subtitle: "Naturally Beautiful",
      buttonText: "Explore Collection",
    },
  ];

  return (
    <section className="py-12 px-6">
      <div className="max-w-[1440px] mx-auto grid md:grid-cols-2 gap-6">
        {collections.map((collection, index) => (
          <div
            key={index}
            className="relative h-[400px] rounded-2xl overflow-hidden group cursor-pointer"
          >
            <img
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              src={collection.image}
              alt={collection.title}
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center p-8">
              <h4 className="text-3xl font-extrabold text-white mb-2">
                {collection.title}
              </h4>
              <p className="text-white/80 mb-6 uppercase tracking-[0.2em] text-xs font-bold">
                {collection.subtitle}
              </p>
              <button className="bg-white text-[#111817] px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-primary transition-colors">
                {collection.buttonText}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CuratedCollections;
