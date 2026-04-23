import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#1f1f1f] text-gray-300 px-6 md:px-16 py-12">
      <div className="max-w-7xl mx-auto">
        
        {/* TOP SECTION */}
        <div className="grid md:grid-cols-4 gap-10">
          
          {/* LOGO + TEXT */}
          <div>
            <div className="w-20 h-20 rounded-full border border-gray-500 flex items-center justify-center mb-4">
              <span className="text-pink-500 font-bold text-sm">
                <img src="/image/Icon.png" alt="Logo" />
              </span>
            </div>

            <p className="text-xs md:text-base w-full  md:text-sm text-gray-400 mb-6">
              "Together for healthier poultry,stronger communities"
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex gap-4">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-600 text-white cursor-pointer">
                <FaFacebookF />
              </div>
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-600 text-white cursor-pointer">
                <FaInstagram />
              </div>
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-600 text-white cursor-pointer">
                <FaXTwitter />
              </div>
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-600 text-white cursor-pointer">
                <FaLinkedinIn />
              </div>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Home</li>
              <li>About Us</li>
              <li>Products</li>
              <li>Blogs</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* HELP */}
          <div>
            <h3 className="text-white font-semibold mb-4">Help</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Help Center</li>
              <li>Trust And Safety</li>
              <li>Privacy Settings</li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Subscribe Aur Newsletter
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe for exclusive news, training tips, and event updates!
            </p>

            <div className=" flex items-center bg-gray-200 rounded-full overflow-hidden">
              <input
                type="text"
                placeholder="Type Here"
                className="flex-1 w-25 px-4 py-2 text-sm text-gray-700 outline-none bg-transparent"
              />
              <button className="bg-pink-600 text-white px-5 py-2 my-1  text-sm rounded-full">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-600 my-8"></div>

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4">
          <p>
            Copyright © 2025 Together In Community. All Rights Reserved.
          </p>

          <div className="flex gap-6">
            <span className="cursor-pointer">Privacy Policy</span>
            <span className="cursor-pointer">Terms And Conditions</span>
          </div>
        </div>

      </div>
    </footer>
    
  );
}