export default function Knowledge() {
  const articles = [
  {
    id: 1,
    title: "Top Challenges Poultry Farmers Face — And How to Overcome Them",
    date: "Aug 15,2022",
    img: "/image/Rectangle 33738.png",
  },
  {
    id: 2,
    title: "Why Preventive Care Matters in Poultry Farming",
    date: "Aug 06,2022",
    img: "/image/Rectangle 33740.png",
  },
  {
    id: 3,
    title: "Nutrition First: Boosting Poultry Growth & Immunity Naturally",
    date: "Aug 10,2022",
    img: "/image/Rectangle 33742.png",
  },
];
  
  return (
    <section className=" py-16 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8     items-center">
        
        {/* LEFT SIDE */}
        <div>
          <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 leading-tight mb-8">
            Knowledge for <br /> Farmers & Vets
          </h1>

          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="relative w-full h-[260px] rounded-xl overflow-hidden">
              <img
                src="/image/Rectangle 33733.png"
                alt="main"
                
                className="object-cover"
              />
            </div>

            <p className="text-sm text-gray-400 mt-4">
              Aug 28, 2023
            </p>

            <h2 className="text-lg font-semibold text-gray-900 mt-2">
              The Future of Poultry Healthcare: Innovations in Veterinary Medicine
            </h2>

            <p className="text-sm text-gray-500 mt-2 leading-relaxed">
              New technologies are transforming poultry farming. From advanced
              vaccines to nutritional solutions, discover what’s next for
              healthier flocks.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col gap-6">
          <p className="text-gray-500 text-sm max-w-md">
            Browse our wide range of veterinary medicines developed to ensure the
            health and productivity of poultry.
          </p>

          {articles.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 items-center bg-white p-4 rounded-2xl shadow-sm"
            >
              <div className="relative w-24 h-20 rounded-xl overflow-hidden flex-shrink-0">
                <img    
                  src={item.img}
                  alt={item.title}
                  
                  className="object-cover"
                />
              </div>

              <div>
                <p className="text-xs text-gray-400">{item.date}</p>
                <h3 className="text-sm font-medium text-gray-900 leading-snug">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
    
  );
}