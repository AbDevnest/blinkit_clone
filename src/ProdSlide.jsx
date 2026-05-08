import Slider from "react-slick";
import { categories } from "./data";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const ProductSlider = () => {
 const settings = {
  dots: false,
  infinite: true,
  speed: 500,
  slidesToShow: 6,
  slidesToScroll: 1,
  arrows: true,
  autoplay: false,
  autoplaySpeed: 2000,
  cssEase: "linear",
  pauseOnHover: true,
  responsive: [
   { breakpoint: 1024, settings: { slidesToShow: 4 } },
   { breakpoint: 768, settings: { slidesToShow: 3 } },
   { breakpoint: 480, settings: { slidesToShow: 2, arrows: false } },
  ],
 };

 const sliderItems = categories.slice(0, 13);

 return (
  <div className="px-3 sm:px-6">
   <div className="flex gap-3 overflow-x-auto pb-4 lg:hidden">
    {sliderItems.map((item , index) => (
     <div key={`${item.name}-${index}`} className="w-32 shrink-0">
      <div className="bg-white rounded-lg shadow-md p-3 text-center">

       <div className="h-24 flex items-center justify-center">
        <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
       </div>

       <h3 className="font-semibold text-sm leading-snug min-h-10">{item.name}</h3>
       
      </div>
     </div>
    ))}

   </div>

   <div className="hidden lg:block">
    <Slider {...settings}>
     {sliderItems.map((item , index) => (
      <div key={`${item.name}-${index}`} className="px-2 py-3">
       <div className="bg-white rounded-lg shadow-md p-4 text-center">

        <div className="h-28 flex items-center justify-center">
         <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
        </div>

        <h3 className="font-semibold text-base leading-snug min-h-10">{item.name}</h3>
        
       </div>
      </div>
     ))}
    </Slider>
   </div>
  </div>
 );
};

export default ProductSlider;
