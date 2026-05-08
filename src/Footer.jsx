import { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { MdAlternateEmail } from "react-icons/md";
import appStoreBadge from "./assets/app1 (1).webp";
import playStoreBadge from "./assets/app1 (2).webp";


function Footer() {
 const [open, setOpen] = useState(false);

 return (
  <>
   {/* DESKTOP FOOTER  */}
   <footer className="hidden lg:block mt-10 text-gray-500 text-sm">
    <div className="max-w-[1280px] mx-auto px-4 py-12">

     <div className="grid grid-cols-12 gap-6">
      {/* Useful Links */}
      <div className="col-span-4">
       <h5 className="text-lg font-semibold text-black mb-5">Useful Links</h5>
       <div className="grid grid-cols-3 gap-4">
        <ul>
         <li><a href="#">Blog</a></li>
         <li><a href="#">Privacy</a></li>
         <li><a href="#">Terms</a></li>
         <li><a href="#">FAQs</a></li>
         <li><a href="#">Security</a></li>
         <li><a href="#">Contact</a></li>
        </ul>
        <ul>
         <li><a href="#">Partner</a></li>
         <li><a href="#">Franchise</a></li>
         <li><a href="#">Seller</a></li>
         <li><a href="#">Warehouse</a></li>
         <li><a href="#">Deliver</a></li>
         <li><a href="#">Resources</a></li>

        </ul>
        <ul>
         <li><a href="#">Recipes</a></li>
         <li><a href="#">Bistro</a></li>
         <li><a href="#">District</a></li>
        </ul>
       </div>
      </div>

      {/* Categories */}
      <div className="col-span-8">
       <h5 className="text-lg font-semibold text-black mb-5">
        Categories <span className="text-green-600 text-xs ml-2">see all</span>
       </h5>
       <div className="grid grid-cols-3 gap-4">
        <ul>
         <li><a href="#">Vegetables & Fruits</a></li>
         <li><a href="#">Cold Drinks & Juices</a></li>
         <li><a href="#">Bakery & Biscuits</a></li>
         <li><a href="#">Dry Fruits, Masala & Oil</a></li>
         <li><a href="#">Organic & Premium</a></li>
         <li><a href="#">Cleaning Essentials</a></li>
         <li><a href="#">Pet Care</a></li>
         <li><a href="#">Fashion & Accessories</a></li>
         <li><a href="#">Books</a></li>
         <li><a href="#">E-Gift Cards</a></li>
        </ul>
        <ul>
         <li><a href="#">Dairy & Breakfast</a></li>
         <li><a href="#">Instant & Frozen Food</a></li>
         <li><a href="#">Sweet Tooth</a></li>
         <li><a href="#">Sauces & Spreads</a></li>
         <li><a href="#">Baby Care</a></li>
         <li><a href="#">Home & Office</a></li>
         <li><a href="#">Beauty & Cosmetics</a></li>
         <li><a href="#">Electronics & Electricals</a></li>
         <li><a href="#">Toys & Games</a></li>
         <li><a href="#">Rakhi Gifts</a></li>
        </ul>
        <ul>
         <li><a href="#">Munchies</a></li>
         <li><a href="#">Tea, Coffee & Health Drinks</a></li>
         <li><a href="#">Atta, Rice & Dal</a></li>
         <li><a href="#">Paan Corner</a></li>
         <li><a href="#">Pharma & Wellness</a></li>
         <li><a href="#">Personal Care</a></li>
         <li><a href="#">Kitchen & Dining</a></li>
         <li><a href="#">Stationery Needs</a></li>
         <li><a href="#">Print Store</a></li>
        </ul>
       </div>
      </div>
     </div>

     {/* Bottom Bar */}
     <div className="mt-10 bg-gray-50 py-8 grid grid-cols-3 text-center items-center">
      <p>© Blink Commerce Private Limited, 2016-2025</p>

       <div className="flex items-center justify-center gap-2">
        <span>Download App</span>
       <img src={appStoreBadge} className="w-28" alt="Download on App Store" />
       <img src={playStoreBadge} className="w-28" alt="Get it on Google Play" />
      </div>

      <div className="flex justify-center gap-3">
       <div className="bg-black p-3 rounded-full">
        <FaFacebookF className="text-white text-sm" />
       </div>

       <div className="bg-black p-3 rounded-full">
        <FaXTwitter className="text-white text-sm" />
       </div>

       <div className="bg-black p-3 rounded-full">
        <FaInstagram className="text-white text-sm" />
       </div>

       <div className="bg-black p-3 rounded-full">
        <FaLinkedinIn className="text-white text-sm" />
       </div>

       <div className="bg-black p-3 rounded-full">
        <MdAlternateEmail className="text-white text-sm" />
       </div>
      </div>
     </div>

     <p className="text-gray-500 text-sm mt-6">
      “Blinkit” is owned & managed by Blink Commerce Private Limited and is not related to GROFFR.COM
     </p>
    </div>
   </footer>

   {/* MOBILE FOOTER */}
   <footer className="lg:hidden text-gray-500 text-sm">
    <div className="bg-gray-50 text-start w-full">
     <h2 className="text-5xl font-black text-gray-300 border-b py-10 px-3">
      India's last <br /> minute app <FaHeart className="inline text-red-400" />
     </h2>
    </div>

    <h3 className="text-start pt-6 pb-10 px-3 font-semibold text-gray-400 bg-gray-50">blinkit</h3>

    <button
     onClick={() => setOpen(!open)}
     className="w-full flex justify-between px-3 py-4 border-y border-gray-300 font-semibold text-gray-600"
    >
     India's last minute app - blinkit
     <span className={`text-xl transition ${open ? "rotate-45" : ""}`}>+</span>
    </button>

    {open && (

     <div className="px-3 ">
      <div className="grid grid-cols-12 gap-6 mt-10">
       {/* Useful Links */}
       <div className="col-span-12">
        <h5 className="text-lg font-semibold text-black mb-5">Useful Links</h5>
        <div className="grid grid-cols-3 gap-4">
         <ul>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Privacy</a></li>
          <li><a href="#">Terms</a></li>
          <li><a href="#">FAQs</a></li>
          <li><a href="#">Security</a></li>
          <li><a href="#">Contact</a></li>
         </ul>
         <ul>
          <li><a href="#">Partner</a></li>
          <li><a href="#">Franchise</a></li>
          <li><a href="#">Seller</a></li>
          <li><a href="#">Warehouse</a></li>
          <li><a href="#">Deliver</a></li>
          <li><a href="#">Resources</a></li>

         </ul>
         <ul>
          <li><a href="#">Recipes</a></li>
          <li><a href="#">Bistro</a></li>
          <li><a href="#">District</a></li>
         </ul>
        </div>
       </div>

       {/* Categories */}
       <div className="col-span-12">
        <h5 className="text-lg font-semibold text-black mb-5">
         Categories <span className="text-green-600 text-xs ml-2">see all</span>
        </h5>
        <div className="grid grid-cols-2 gap-4">
         <ul>
          <li><a href="#">Vegetables & Fruits</a></li>
          <li><a href="#">Cold Drinks & Juices</a></li>
          <li><a href="#">Bakery & Biscuits</a></li>
          <li><a href="#">Dry Fruits, Masala & Oil</a></li>
          <li><a href="#">Organic & Premium</a></li>
          <li><a href="#">Cleaning Essentials</a></li>
          <li><a href="#">Pet Care</a></li>
          <li><a href="#">Fashion & Accessories</a></li>
          <li><a href="#">Books</a></li>
          <li><a href="#">E-Gift Cards</a></li>
          <li><a href="#">Munchies</a></li>
          <li><a href="#">Tea, Coffee & Health Drinks</a></li>
          <li><a href="#">Atta, Rice & Dal</a></li>
          <li><a href="#">Paan Corner</a></li>
          <li><a href="#">Pharma & Wellness</a></li>
         </ul>
         <ul>
          <li><a href="#">Dairy & Breakfast</a></li>
          <li><a href="#">Instant & Frozen Food</a></li>
          <li><a href="#">Sweet Tooth</a></li>
          <li><a href="#">Sauces & Spreads</a></li>
          <li><a href="#">Baby Care</a></li>
          <li><a href="#">Home & Office</a></li>
          <li><a href="#">Beauty & Cosmetics</a></li>
          <li><a href="#">Electronics & Electricals</a></li>
          <li><a href="#">Toys & Games</a></li>
          <li><a href="#">Rakhi Gifts</a></li>
          <li><a href="#">Personal Care</a></li>
          <li><a href="#">Kitchen & Dining</a></li>
          <li><a href="#">Stationery Needs</a></li>
          <li><a href="#">Print Store</a></li>
         </ul>

        </div>
       </div>
      </div>
      {/* // bottom bar */}
      <div className="px-4 py-4 text-sm mt-10 bg-gray-50 text-center">
       <p className="py-5">© Blink Commerce Private Limited, 2016-2025</p>

       <div className="flex flex-col items-center justify-center gap-3">
        <div>
         <span>Download App</span>
        </div>
        <div className="flex gap-2">
         <img src={appStoreBadge} className="w-28" alt="Download on App Store" />
         <img src={playStoreBadge} className="w-28" alt="Get it on Google Play" />
        </div>
       </div>

       <div className="flex justify-center gap-3 my-4">
        <div className="bg-black p-3 rounded-full">
         <FaFacebookF className="text-white text-sm" />
        </div>

        <div className="bg-black p-3 rounded-full">
         <FaXTwitter className="text-white text-sm" />
        </div>

        <div className="bg-black p-3 rounded-full">
         <FaInstagram className="text-white text-sm" />
        </div>

        <div className="bg-black p-3 rounded-full">
         <FaLinkedinIn className="text-white text-sm" />
        </div>

        <div className="bg-black p-3 rounded-full">
         <MdAlternateEmail className="text-white text-sm" />
        </div>
       </div>
      </div>

      <p className="text-gray-500 text-sm my-6">
       “Blinkit” is owned & managed by Blink Commerce Private Limited and is not related to GROFFR.COM
      </p>
     </div>
    )}
   </footer>
  </>
 );
}

export default Footer;
