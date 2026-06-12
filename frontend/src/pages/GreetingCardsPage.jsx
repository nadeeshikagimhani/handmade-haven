import { useState, useEffect, useContext } from "react";
import { commonFilters, pageFilters } from "../data/filterConfig";

import FilterSidebar from "../components/FilterSideBar";
import ProductGrid from "../components/ProductGrid";
import { ShopContext } from "../context/ShopContext";
import SubHero from "../components/SubHero";

import { MdKeyboardArrowDown } from "react-icons/md";

export default function GreetingCardsPage() {

  const { cardProducts, search } = useContext(ShopContext);

  const [filters, setFilters] = useState({});
  const [filteredProducts, setFilteredProducts] = useState(cardProducts);
  const [showFilter, setShowFilter] = useState(false);

  const [sortType, setSortType] = useState('relavent');

  const config = [...commonFilters, ...pageFilters.GreetingCards];

  useEffect(() => {
    let result = [...cardProducts];

    Object.keys(filters).forEach(key => {
      if (filters[key]?.length) {
  
        result = result.filter(item => {
          const itemValue = item[key];
  
          // CASE 1: item value is an array (color, size)
          if (Array.isArray(itemValue)) {
            return itemValue.some(val =>
              filters[key].includes(val)
            );
          }
  
          // CASE 2: item value is a string (style, occasion, etc.)
          return filters[key].includes(itemValue);
        });
      }
    });

          // 2. APPLY SORTING
      if (sortType === "low-high") {
        result = result.sort((a, b) => a.price - b.price);
      }

      else if (sortType === "high-low") {
        result = result.sort((a, b) => b.price - a.price);
      }

      if(search){
        result = result.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
      }

    setFilteredProducts(result);
  }, [filters, sortType, cardProducts, search]);

  return (
    
    <div>

      <SubHero title1={"Greeting"} title2={"Cards"} description={"From minimal wedding stationery to aesthetic tabletop accents, our collections are entirely handmade to bring warmth to your home and joy to your loved ones."}/>

      <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] mt-16 flex flex-row justify-between items-center">

        <h4 className="hidden sm:block font-outfit font-semibold text-xl">Filters</h4>
        <button
          className="sm:hidden mb-4 border border-gray-300 px-4 py-2 rounded-lg font-outfit font-semibold text-lg"
          onClick={() => setShowFilter(true)}>
              Filters
        </button>

        {/* product sort */}
        <div className="relative w-fit">
            <select
              onChange={(e) => setSortType(e.target.value)}
              className="appearance-none border border-gray-300 text-sm pl-4 pr-10 py-3 -mt-4 rounded-lg font-quicksand font-medium">
                <option value='relavent'>Sort by: Relavent</option>
                <option value='low-high'>Sort by: Low-Hight</option>
                <option value='high-low'>Sort by: High-Low</option>
            </select>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <MdKeyboardArrowDown/>
          </span>
        </div>
        
        
      </div>

      <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] mt-10 flex gap-6">

      <FilterSidebar
        filters={filters}
        setFilters={setFilters}
        config={config}
        showFilter={showFilter}
        setShowFilter={setShowFilter}
      />

        <div className="flex-1">
          <ProductGrid products={filteredProducts} />
        </div>

      </div>

    </div>
    
  );
}