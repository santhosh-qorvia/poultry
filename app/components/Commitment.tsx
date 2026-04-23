export default function Commitment() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 px-4 py-10 md:px-10 md:py-16 items-center">
      <div className="order-1 md:order-2">
        {/* <h2 className="text-3xl sm:text-4xl md:text-8xl lg:text-6xl font-semibold tracking-tight text-slate-900 leading-tight mb-5"></h2> */}
        <h2 className="text-2xl md:text-7xl font-semibold ">
          Committed to Animal Health & Farmer Success
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl mb-8">
          We provide advanced veterinary solutions for better livestock care. Our mission is to support farmers with innovative, science-backed products that promote healthier animals and higher farm productivity.
        </p>
        <div className="inline-flex flex-wrap items-center gap-3 bg-[#AF008C] text-white rounded-full px-4 py-3 hover:bg-[#9b007c] transition duration-300 w-fit">
          <span className="text-sm sm:text-base">Learn More About Us</span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0f172a] text-base">
            →
          </span>
        </div>
      </div>

      <div className="order-2 md:order-1">
        <img
          src="/image/Rectangle 2.png"
          alt="doctor"
          className="w-full h-auto rounded-[32px] object-cover shadow-2xl"
        />
      </div>
    </div>
  );
}