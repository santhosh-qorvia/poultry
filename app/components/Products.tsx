export default function Products() {
  const items = [
    {
      name:"Avivax™ – Poultry vaccine for respiratory infections.",
      image:"/image/autocad (4).png"
    }, 
    {
      name:"NutriBoost-p™ Nutritional supplement for poultry growth.",
      image:"/image/autocad (5).png"
    },
    {
      name:"CocciGuard™ – Treatment & prevention of coccidiosis.",
      image:"/image/autocad (6).png"
    },
    {
      name:"Hepacare™ – Liver tonic for Healthier poultry metabolism.",
      image:"/image/autocad (7).png"
    }

  ];


  return (

    

    <section className="p-10">
      <h2 className="text-6xl font-semibold mb-8 ">
        Explore Our Products
      </h2>

      <div className="grid md:grid-cols-4 gap-6 ">
        {items.map((item,i) => (
          
          <div  key={i} className="flex items-center justify-center  bg-white">
      
      {/* Card */}
      <div className="w-[240px]  rounded-2xl p-4">
        <div className="bg-[#f3f4f6] rounded-xl p-4">
          {/* Image Section */}
        <div className="relative  rounded-xl h-[180px] flex items-center justify-center">
          
          {/* Wishlist Icon */}
          <div className="absolute top-2 right-2 w-7 h-7 rounded-full border border-pink-400 flex items-center justify-center text-pink-500 text-sm">
            ♡
          </div>

          {/* Product Image */}
          <img
            src={item.image}
            alt="product"
            className="h-[130px] object-contain"
          />
        </div>

        {/* Button */}
        <button className="mt-3 w-full bg-black text-white py-2 rounded-full text-sm font-medium">
          Get Quote
        </button>
        </div>
        
          
        {/* Rating */}
        <div className="flex items-center mt-3 text-yellow-400 text-sm">
          ★★★★★
        </div>

        {/* Description */}
        <p className="text-sm text-gray-800 mt-1">
          {item.name}
        </p>

        {/* MOQ */}
        <p className="text-xs text-gray-500 mt-1">
          MOQ: 100 pcs
        </p>

        {/* Price */}
        <p className="text-sm font-semibold mt-1">
          $19.00
        </p>

      </div>
    </div>
          
          
          // <div key={item.name} className="border p-4 rounded-xl text-center">
          //   <img src={item.image} className="mx-auto mb-4" />
          //   <h3 className="font-medium">{item.name} </h3>
          // </div>

        ))}
      </div>
    </section>
  );
}