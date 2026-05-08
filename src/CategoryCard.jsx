import { categories } from "./data";

function CatCard() {
  return (
      <div className="grid grid-cols-2 gap-x-3 gap-y-5 px-3 min-[560px]:grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-10 lg:gap-4">

        { categories.map((item , index) => (
          <div key={index} className="text-center cursor-pointer">
            
            <div className="aspect-square bg-sky-50 rounded-xl p-3 flex justify-center items-center hover:scale-105 transition-all duration-300">
              <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
            </div>

            <p className="text-gray-600 text-xs sm:text-sm mt-2 font-medium leading-snug">
              {item.name}
            </p>

          </div>
        )) }

      </div>
  );
}

export default CatCard;
