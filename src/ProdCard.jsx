import { useEffect, useMemo, useState } from "react"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const API_KEY = import.meta.env.VITE_API_KEY

const API =
  `https://api.apify.com/v2/datasets/0dwrqtH1c03NilmBf/items?token=${API_KEY}`;

let productsRequest;

async function fetchProducts() {
  if (!productsRequest) {
    productsRequest = fetch(API)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Products API is not available");
        }

        return response.json();
      })
      .then((data) => (Array.isArray(data) ? data : []))
      .catch(() => []);
  }

  return productsRequest;
}

function ProductItem({ data }) {
  const image = data.images?.[0];

  return (
    <div className="h-full bg-white rounded-xl border border-gray-200 p-2 hover:shadow-md transition">
      <div className="h-28 sm:h-32 flex justify-center items-center">
        <img
          src={image}
          alt={data.name}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div className="flex items-center gap-1 text-xs text-gray-600">
        <span className="bg-gray-100 px-2 py-[2px] rounded-md font-medium">
          19 MINS
        </span>
      </div>

      <h4 className="text-sm font-semibold mt-2 leading-snug min-h-10 line-clamp-2">
        {data.name}
      </h4>

      <p className="text-xs text-gray-500 mt-1">{data.quantity}</p>

      <div className="flex items-center justify-between gap-2 mt-3">
        <div className="min-w-0">
          <p className="text-sm font-bold">₹{data.price}</p>
          <div className="min-h-[16px]">
            {data.mrp > data.price && (
              <p className="text-xs text-gray-400 line-through">₹{data.mrp}</p>
            )}
          </div>
        </div>

        <button className="shrink-0 border border-green-600 text-green-600 px-3 sm:px-4 py-1 rounded-lg text-sm font-semibold hover:bg-green-600 hover:text-white cursor-pointer">
          ADD
        </button>
      </div>
    </div>
  );
}

function ProdCard() {

  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(
    () => {
      let mounted = true;

      fetchProducts().then((data) => {
        if (mounted) {
          setProduct(data);
          setLoading(false);
        }
      });

      return () => {
        mounted = false;
      };
    },
    []
  )

  const productSections = useMemo(
    () => {
      const groups = product.reduce((acc, item) => {
        const title = item.sub_category || item.category || item.search_query || "Products";

        if (!acc[title]) {
          acc[title] = [];
        }

        acc[title].push(item);
        return acc;
      }, {});

      return Object.entries(groups).filter(([, items]) => items.length >= 5);
    },
    [product]
  );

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
      { breakpoint: 510, settings: { slidesToShow: 2, arrows: false } },
      { breakpoint: 360, settings: { slidesToShow: 1, arrows: false } },
    ],
  };

  if (loading) {
    return <p className="px-3 py-8 text-gray-500">Loading products...</p>;
  }

  if (productSections.length === 0) {
    return <p className="px-3 py-8 text-gray-500">No products found.</p>;
  }

  return productSections.map(([heading, sectionProducts]) => (
    <section key={heading} className="mb-8">
      <h1 className="font-bold text-xl sm:text-2xl lg:text-3xl w-full my-4 px-3">{heading}</h1>

      <div className="grid grid-cols-2 gap-3 px-3 sm:grid-cols-3 lg:hidden">
        {sectionProducts.map((data, index) => (
          <ProductItem key={`${data.product_id || data.name}-${index}`} data={data} />
        ))}
      </div>

      <div className="relative hidden px-6 lg:block">
        <Slider {...settings}>
          {
            sectionProducts.map((data, index) => (
              <div key={`${data.product_id || data.name}-${index}`} className="px-2">
                <ProductItem data={data} />
              </div>
            ))
          }
        </Slider>
      </div>
    </section>
  ))
}

export default ProdCard
