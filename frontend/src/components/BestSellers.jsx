import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductCard from "./ProductCard";

const BestSellers = () => {

  const { cardProducts } = useContext(ShopContext);
  const { decorProducts } = useContext(ShopContext);

  const [bestSeller, setBestSeller] = useState([]);

  useEffect(() => {

    // merge both arrays
    const allProducts = [...cardProducts, ...decorProducts];
  
    // filter best sellers
    const bestProducts = allProducts.filter(
      (item) => item.bestSellers
    );
  
    // random shuffle
    const shuffledProducts = bestProducts.sort(
      () => 0.5 - Math.random()
    );
  
    // take first 8
    setBestSeller(shuffledProducts.slice(0, 8));
  
  }, [cardProducts, decorProducts]);

  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] mt-10">
      {/* section title */}
      <div className="py-16">
        <div className="text-center">
        <Title text1={'Best Selling'} text2={'Handcrafts'}/>
        <p className="flex items-center mx-auto font-secondary font-medium text-body text-[14px] lg:text-[16px] w-full lg:w-1/2">From minimal wedding stationery to aesthetic tabletop accents, our collections are entirely handmade to bring warmth to your home and joy to your loved ones.</p>
        </div>
      </div>

      {/* product display */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 gap-y-6">
          {
            bestSeller.map((item, index) => (
              <ProductCard 
              key={index}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}/>
            ))
          }
        </div>
    </div>
  )
}

export default BestSellers