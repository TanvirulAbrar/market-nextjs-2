const JournalBlog = () => {
  const articles = [
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCve0K0NaqwI9m-BXq5Dsz133hbP1kqh_NRdI3n0loUKilohQqqcvSq2H7dddwSpWl5xVAv8QtEdcx_UEmYmsQSQ-jFHvDBPDpPA6QAiyl6pd9T1pTMiSgz0icno06pcZBLJpG8fE2tHFM2z6FnlyQBrktyPI0oAphdpso-6Vqosa3JJ-TCBJvI7Gl0FSig10YFY4Rw5DKVcsgDODdUnDenBY4WmDnB2qOTv6VIsW47i1lf84cqxqoh7JjxJgoiqwfgPeRr82OGxcy2",
      category: "Minimalism",
      title: "The 10 Items Every Home Needs",
      readTime: "4 min read",
    },
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDtGAysiK39tFA46f7c4tbXf4Bz--GVeB2Jtp_-toEluSi4Zazas9tLxdsW9BJO8OkGZKaFHnFeiyk44JPZyFFNvibfgyWpiQxWhSZFVx25uTfEBSsEy7aavalktGhu7VdgqSGDPiibzAf2mkdbae2ba0enCkfxZgtfr8h8f6SahfJH2x42X11WrF5iTDeDYQJIT_s_BRiUkn6Hs8dTahF6Yf4_X1wI_0-CLBReaejIIPKBnAHYMLVcAnfMF_9K044B6Xe5OeoqsY2H",
      category: "Slow Living",
      title: "The Art of Handcrafted Dining",
      readTime: "6 min read",
    },
    {
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCRr8UbhiFdes1sNtQMeDhtf4OKD3a-M5_t9v_62tHqINCwxQs4jziiUDbQjx6gqIzFB5NvlG7wVWRZciCWTdGZAb_V1KKMP5RQASk3G68SQtD2Z3JwmzEMV8hxE63yICkappXx1kxdfhfG1c_QbLuptKnuFIuwG3RON23Li8iRs536ka_KpJJK0bHrtK77CMsr_aHFTpX-6y3M7iqUmCBksgzxUNqQ1lP5A03V-Vah3uh_CSgKZH6NCnBJyWmcSFy62GtHfQ151Uvh",
      category: "Wellness",
      title: "Rituals for Better Sleep",
      readTime: "5 min read",
    },
  ];

  return (
    <section className="py-20 bg-background-light">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h3 className="text-4xl font-extrabold uppercase tracking-tight">
            The Journal
          </h3>
          <p className="text-[#618983] text-lg">
            Insights on design, sustainability, and lifestyle.
          </p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          <article className="lg:col-span-2 relative h-[500px] rounded-2xl overflow-hidden group cursor-pointer">
            <img
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKO44ztsmdiD4ROsZJXHwIsGjbVj5j_0bfi7iuC0e_1vLiU7GWrP3WfKsu5vTtX0y7WJqB04hbhXz5dkOlYqDeU53vhWSruyE6_69IIEfwKpDBVuFsODvdIslxcxPyHnzQWhz1baAgK8lyxv9nhkMAVdyCGMo041-_ZUf1yRK3FZQjQDnfgD4MBDCgvdFEhp1eaykMJ14n1BrpoUnb0OAfKxXnOn-lQ_L3rMcqgoi5RlrGIZb4r9GJ7DQD37XT6faaFW0SRromCdPt"
              alt="Calm morning scene with coffee and open notebook"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-10">
              <span className="text-primary text-xs font-bold uppercase mb-2">
                Sustainable Living
              </span>
              <h4 className="text-3xl font-extrabold text-white mb-4">
                Designing a Carbon-Neutral Workspace
              </h4>
              <p className="text-white/70 max-w-lg mb-6">
                Expert tips on choosing materials and tech that reduce your
                environmental footprint without sacrificing style.
              </p>
              <button className="text-white font-bold flex items-center gap-2 group/btn">
                Read More
                <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
            </div>
          </article>
          <div className="flex flex-col gap-8">
            {articles.map((article, index) => (
              <article key={index} className="flex gap-4 group cursor-pointer">
                <div className="size-32 rounded-xl overflow-hidden shrink-0">
                  <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    src={article.image}
                    alt={article.title}
                  />
                </div>
                <div className="space-y-2">
                  <span className="text-primary text-[10px] font-bold uppercase tracking-widest">
                    {article.category}
                  </span>
                  <h5 className="font-bold leading-snug">{article.title}</h5>
                  <p className="text-xs text-[#618983]">{article.readTime}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JournalBlog;
