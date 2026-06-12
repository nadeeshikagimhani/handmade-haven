import { createContext, useState } from "react";
import { cardProducts } from "../data/assets";
import { decorProducts } from "../data/assets";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {


  const currency = '€';
  const deliveryFee = 10;
   
  //serach bar
  const [search, setSearch] = useState('');

  const value = {
    cardProducts, decorProducts,
    currency, deliveryFee,
    search, setSearch

  }

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  )
}

export default ShopContextProvider;