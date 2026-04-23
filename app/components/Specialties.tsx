export default function Specialties() {
  const items = [
    {
      name:"Poultry",
      description:"Preventive & treatment medicines for chickens.",
      image:"/image/disease.png"
    }, 
    {
      name:"Nutritional Support",
      description:"Essential nutrients for optimal chicken health.",
      image:"/image/nutritional.png"
    },
    {
      name:"Disease Control",
      description:"Effective treatments for common poultry diseases.",
      image:"/image/poultry.png"
    }
  ];

  return (
    // <section className="bg-pink-100 px-4 py-2 sm:px-6 sm:py-12 lg:px-8"></section>
    <section className="container bg-pink-100 px-4 py-4">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl pt-3 sm:text-4xl md:text-5xl font-semibold text-slate-900 mb-8">
          Our Veterinary Specialties
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {items.map((item, i) => (
          <div  key={i} className="mx-1 flex items-center justify-center  bg-[#f3e8f7]">
      <div className="relative w-[320px] bg-white rounded-[28px] p-4 ">
        
        {/* Image */}
        <div className="overflow-hidden rounded-[20px]">
          <img 
            src={item.image}
            alt={item.name}   
            className="w-full h-[160px] object-cover"
          />
        </div>

        {/* Content */}
        <div className="mt-4 pr-12">
          <h2 className="text-[18px] font-semibold text-gray-800">
            {item.name}
          </h2>
          <p className="text-[14px] text-gray-500 w-55 mt-1 leading-snug">
            {item.description}
          </p>
        </div>

        {/* Curved Cut (fake shape) */}
        <div className="absolute bottom-0 right-0 w-20 h-20 bg-[#f3e8f7] rounded-tl-[40px]"></div>

        {/* Button */}
        <button className="absolute bottom-3 right-3 w-12 h-12 p-7 bg-[#AF008C] text-white rounded-full flex items-center justify-center shadow-lg text-lg">
          ↗
        </button>
      </div>
    </div>
        ))}
      </div>
      <div className="w-40 m-auto px-3 my-5  flex  flex-row  justify-around items-baseline w-30 h-10 bg-[#AF008C] p-2 rounded-4xl">
                <button className="flex text-[#ffffff]">Contact Us </button>
                <div className="w-6 h-6  bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100 transition">
                    <span className="text-black text-sm p-2">→</span>
                </div>
            </div>
    </section>
  );
}