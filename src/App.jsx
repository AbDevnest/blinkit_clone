import CatCard from "./CategoryCard";
import ProdCard from "./ProdCard";
import ProductSlider from "./ProdSlide";
import Header from "./Header";
import Footer from "./Footer";

function App() {
  return (
    <>
      <div className="w-full overflow-x-hidden">
       <Header />

      <div className="max-w-[1280px] mt-8 sm:mt-10 lg:mt-28 mx-auto">
        <CatCard />
      </div>

      <div className="max-w-[1280px] mt-10 lg:mt-16 mx-auto">
        <ProdCard />
      </div>

      <div className="max-w-[1280px] my-10 lg:my-15 mx-auto">
        <ProductSlider />
      </div>
      
      <Footer />
      </div>

    </>
  )
}

export default App;
