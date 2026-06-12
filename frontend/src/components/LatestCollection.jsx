import { useContext, useState, useEffect } from "react"
import { ShopContext } from "../context/ShopContext"
import Title from "./Title";
import ProductCard from "./ProductCard";

const LatestCollection = () => {

  const { cardProducts } = useContext(ShopContext);
  const { decorProducts } = useContext(ShopContext);

  const [ latestCardCollection, setLatestCardCollection] = useState([]);
  const [ latestDecoCollection, setLatestDecoCollection] = useState([]);

  useEffect (() => {
    setLatestCardCollection(cardProducts.slice(0,4));
    setLatestDecoCollection(decorProducts.slice(0,4));
  }, [])

  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">

      {/* section title */}
      <div className="mt-5">
        <div className="text-center">
        <Title text1={'Latest'} text2={'Collection'}/>
        <p className="flex items-center mx-auto font-secondary font-medium text-body text-[14px] w-full lg:w-1/2 lg:text-[16px]">From minimal wedding stationery to aesthetic tabletop accents, our collections are entirely handmade to bring warmth to your home and joy to your loved ones.</p>
        </div>
      </div>

      {/* product display 1 */}
      <div>
        <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 mt-8">
          <p className="w-8 md:w-11 h-0.5 bg-[#eb4848]"></p>
          <p className="font-semibold font-secondary md:text-base">Greeting Cards</p>
        </div>
        <button className="btn-small mt-10">
        View all Products
      </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 gap-y-6 mt-8">
          {
            latestCardCollection.map((item, index) => (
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

      {/* product display 1 */}
      <div className="mt-8">
        <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 mt-8">
          <p className="w-8 md:w-11 h-0.5 bg-[#eb4848]"></p>
          <p className="font-semibold font-secondary md:text-base">Home & Decos</p>
        </div>
        <button className="btn-small mt-10">
        View all Products
      </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 gap-y-6 mt-8">
          {
            latestDecoCollection.map((item, index) => (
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
    </div>
  )
}

export default LatestCollection