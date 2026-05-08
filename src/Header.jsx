import { CiSearch } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";
import { FaCaretDown } from "react-icons/fa";
import { FaRegUserCircle } from "react-icons/fa";
import logo from "./assets/logo.svg";

function Header() {
  return (
    <>
      <header className="sticky  w-full top-0 z-50 bg-white">
        
        {/* Desktop Navbar */}
        <nav className="hidden lg:flex border-b border-gray-300">
          <div className="w-full flex items-center justify-between px-6">
            
            {/* Logo */}
            <a href="#" className="ps-4 pe-8">
              <img src={logo} className="w-[120px]" alt="Blinkit" />
            </a>

            <div className="flex items-center justify-between w-full">
              
              {/* Location */}
              <div className="border-l border-gray-300 px-11 py-5 cursor-pointer hover:bg-gray-100">
                <h5 className="font-bold text-lg">Delivery in 20 minutes</h5>
                <p className="text-sm flex items-center gap-2">
                  Mal ki Dhani, Bambala, Jaipur
                  <FaCaretDown />
                </p>
              </div>

              {/* Search */}
              <form className="flex items-center bg-gray-100 rounded-xl px-4 py-3 flex-1 border border-gray-200">
                <button type="submit" className="text-gray-500 mr-3">
                  <CiSearch className="text-xl " />
                </button>
                <input
                  type="text"
                  placeholder="Search for products"
                  className="bg-transparent outline-none w-full text-sm"
                />
              </form>

              {/* Actions */}
              <div className="flex gap-2 ml-auto ps-4">
                <button className="px-10 py-2 text-lg hover:bg-gray-100 rounded-md">
                  Login
                </button>

                <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md font-semibold">
                  <IoCartOutline />
                  My Cart
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile Navbar */}
        <nav className="lg:hidden border-b border-gray-300">
          <div className="px-3 py-3 flex flex-col gap-3">

            <div className="flex justify-between items-center">
              <div className="min-w-0 pr-3">
                <h6 className="font-bold text-base sm:text-lg">Delivery in 20 minutes</h6>
                <p className="text-xs sm:text-sm flex items-center gap-2 truncate">Mal ki Dhani, Bambala, Jaipur 
                  <FaCaretDown />
                </p>
              </div>

              <button className="text-2xl text-gray-800">
                <FaRegUserCircle />
              </button>
            </div>

            {/* Mobile Search */}
            <form className="flex items-center bg-gray-100 rounded-xl px-3 py-2">
              <CiSearch className="text-gray-500 mr-2 text-xl" />
              <input
                type="text"
                placeholder="Search for products"
                className="bg-transparent outline-none w-full py-2"
              />
            </form>

          </div>
        </nav>

      </header>
    </>
  );
}

export default Header;
