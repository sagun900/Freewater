import {
  BsDiscord,
  BsReddit,
  BsLinkedin,
  BsTwitterX,
  BsYoutube,
  BsFacebook,
  BsInstagram,
  BsTiktok,
} from "react-icons/bs";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16 px-6 sm:px-12 md:px-[100px] lg:px-[180px]">
      <div className="container mx-auto flex flex-col lg:flex-row justify-between items-start gap-12">
        {/* Left section (main text + links) */}
        <div className="space-y-4 text-sm sm:text-base max-w-sm">
          <p className="text-xl sm:text-2xl mb-3 font-light">
            Because water should be free
          </p>
          <p className="leading-relaxed">
            Help us spread the word and share our movement with your friends and
            family.
          </p>

          <button className="bg-blue-300 text-white text-sm sm:text-base px-5 py-2 rounded-sm hover:bg-blue-400 transition cursor-pointer">
            Contact Us &gt;
          </button>

          {/* Split links into two columns */}
          <div className="grid grid-cols-2 gap-y-3 mt-8 text-sm sm:text-base">
            {/* Left column */}
            <div className="space-y-2">
              <p className="hover:text-blue-300 cursor-pointer">Contact</p>
              <p className="hover:text-blue-300 cursor-pointer">Projects</p>
              <p className="hover:text-blue-300 cursor-pointer">Hall Of Fame</p>
            </div>

            {/* Right column */}
            <div className="space-y-2">
              <p className="hover:text-blue-300 cursor-pointer">
                Order FreeWater® Boxes
              </p>
              <p className="hover:text-blue-300 cursor-pointer">
                Order FreeWater® Bottles
              </p>
              <p className="hover:text-blue-300 cursor-pointer">Shop Apparel</p>
            </div>
          </div>
        </div>

        {/* Right section (social icons) */}
        <div className="w-full lg:w-auto flex justify-center lg:justify-end pt-50">
          <div className="grid grid-cols-4 sm:grid-cols-4 gap-5 text-2xl sm:text-3xl">
            <BsTiktok className="cursor-pointer hover:text-gray-400 transition" />
            <BsInstagram className="cursor-pointer hover:text-gray-400 transition" />
            <BsFacebook className="cursor-pointer hover:text-gray-400 transition" />
            <BsTwitterX className="cursor-pointer hover:text-gray-400 transition" />
            <BsYoutube className="cursor-pointer hover:text-gray-400 transition" />
            <BsDiscord className="cursor-pointer hover:text-gray-400 transition" />
            <BsReddit className="cursor-pointer hover:text-gray-400 transition" />
            <BsLinkedin className="cursor-pointer hover:text-gray-400 transition" />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-xs sm:text-sm text-center mt-16 opacity-70">
        <p>© {new Date().getFullYear()} FreeWater® | All rights reserved.</p>
      </div>
    </footer>
  );
}
