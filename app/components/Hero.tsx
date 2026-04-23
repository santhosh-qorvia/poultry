export default function Hero() {
  return (
    <div className="w-full px-1 py-2">
      <div
        className="relative  md:w-full md:h-[100vh] bg-cover bg-no-repeat bg-center rounded-2xl overflow-hidden"
        style={{ backgroundImage: "url('/image/home_banner.png')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Content */}
        <div className="relative h-full flex items-center justify-start px-4 sm:px-6 md:px-12 lg:px-16 py-12 md:py-20">
          <div className="w-full sm:w-3/4 md:w-1/2 space-y-3 sm:space-y-5">
            <h1 className="text-2xl md:text-7xl   text-white">
              Leading the Future of Animal Health
            </h1>

            <p className="text-sm md:text-lg text-gray-300">
              We manufacture trusted, science-backed veterinary medicines to keep
              your animals healthier and your farm more productive.
            </p>

            <div className="flex flex-row gap-2 sm:gap-4 pt-2 sm:pt-4">
              <button className="bg-pink-600 text-[11px] hover:bg-pink-700 transition-colors text-gray-300 font-medium px-3 sm:px-8 py-2 sm:py-2.5 rounded-full text-xs sm:text-base">
                Explore Products
              </button>
              <button className="border-2 border-gray-300 text-[11px] hover:bg-white hover:text-gray-900 transition-colors text-gray-300 font-medium px-3 sm:px-8 py-2 sm:py-2.5 rounded-full text-xs sm:text-base">
                Learn More About Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}










// export default function Hero() {
  
//   return (

//      <div className="w-full px-1   py-2 ">
      
//        <div className="relative   w-full h-[100vh]  bg-cover bg-no-repeat bg-center rounded-2xl overflow-hidden"
//   style={{ backgroundImage: "url('/image/home_banner.png')" }}>
//              {/* Overlay */}
//            <div className="absolute inset-0 bg-black/30"></div>
           
//            {/* Content */}
//            <div className="relative  bg-red-300 flex items-center justify-start px-4 sm:px-6 md:px-12 lg:px-16 py-12 md:py-20">
//               <div className="w-full md:w-1/2 space-y-4 sm:space-y-6">
//                 <h1 className="text-2xl md:text-7xl   text-white ">
//                   Leading the Future of Animal Health
//                 </h1>

//                 {/* <p className="text-sm sm:text-base font-light md:text-lg text-white/95 leading-relaxed max-w-md"></p> */}
//                 <p className="text-gray-300 ">
//                   We manufacture trusted, science-backed veterinary medicines to keep your animals healthier and your farm more productive.
//                 </p>
//                 <div className="flex flex-row  gap-2 sm:gap-4 pt-4">
//                   <button className="bg-pink-600 text-[11px] hover:bg-pink-700 transition-colors text-gray-300 font-medium px-3 sm:px-8 py-2 sm:py-2.5 rounded-full text-xs sm:text-base">
//                     Explore Products
//                   </button>
//                   <button className="border-2 border-gray-300 text-[11px] hover:bg-white hover:text-gray-900 transition-colors text-gray-300 font-medium px-3 sm:px-8 py-2 sm:py-2.5 rounded-full text-xs sm:text-base">
//                     Learn More About Us
//                   </button>
//                 </div>
//               </div>
//            </div>
//         </div>
//     </div>
    
//   )
// }                       