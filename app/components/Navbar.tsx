export default function navbar() {
    return (

        // Navbar
        <nav className="container  flex flex-row  justify-between md:justify-around items-center  m-auto ">

            <div className="p-2">
                <img src="/image/Icon.png" alt="logo" width={60} height={60} />
            </div>
            <ul className=" hidden md:block font-sans md:flex flex-row justify-between    w-100">
                <li><a href="/">Home</a></li>
                <li className="text-gray-400"><a href="/aboutus ">About Us</a></li>
                <li className="text-gray-400"><a href="/ourproducts">Our Products</a></li>
                <li className="text-gray-400"><a href="/speacialities">Speacialities</a></li>
                <li className="text-gray-400"><a href="/blog"> Blog</a></li>
            </ul>
            <div className="w-40 hidden px-3 md:block  md:flex  flex-row  justify-around items-baseline w-30 h-10 bg-[#AF008C] p-2 rounded-4xl">
                <button className="flex text-[#ffffff]">Contact Us </button>
                <div className="w-6 h-6  bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100 transition">
                    <span className="text-black text-sm p-2">→</span>
                </div>
            </div>
            {/* responsives */}
            <button className="block md:hidden text-2xl m-1 " >
                ☰
            </button>
        </nav>
        // end of navbar


    )
}