import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { FaStar } from "react-icons/fa6";
import { FaRegStarHalfStroke } from "react-icons/fa6";

const Product = () => {


  // using this hook, gets the product's ID
  const {product_id} = useParams();

  //take products
  const { cardProducts, decorProducts, currency } = useContext(ShopContext);

  const [productData, setProductData] = useState(false);

  const [size, setSize] = useState('');

  const isBestSeller = productData.rating >= 4;

  const fetchProductData = () => {

    const allProducts = [...cardProducts, ...decorProducts];
  
    const product = allProducts.find(
      (item) => item._id === product_id
    );
  
    if (product) {
      setProductData(product);
    }
  };

  useEffect(()=> {
    fetchProductData();
  },[product_id, cardProducts, decorProducts])

  return productData ? (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] pt-10 transition-opacity ease-in duration-500 opacity-100">

      <div className="flex flex-col gap-12 md:flex-row">
        {/* product images */}
        <div className="flex-1 flex flex-col-reverse sm:flex-row">

          <div className="w-full">
            <img
            src={productData.image} alt=""
            className="w-full h-auto" />
          </div>

        </div>

        {/* product info */}
        <div className="flex-1">
        <span className={`text-xs ${isBestSeller ? "bg-[#eb4848]" : "bg-green-600"} text-white px-2 py-0.5 rounded`}>
          {isBestSeller ? "Best Seller" : "Popular Item"}
        </span>
          <h2 className="font-medium text-2xl mt-2">
            {productData.name}
          </h2>
          <div className="flex items-center gap-1 mt-2">
          {[1, 2, 3, 4, 5].map((star) => (
            star <= productData.rating
              ? <FaStar key={star} className="w-3 h-3 text-yellow-400" />
              : <FaRegStarHalfStroke key={star} className="w-3 h-3 text-gray-300" />
          ))}
          <span className="ml-2 text-xs bg-gray-100 px-2 py-0.5 rounded">
            {productData.rating}/5
          </span>

        </div>

          <p className="mt-5 text-3xl font-medium">{currency} {productData.price}</p>
          <p className="mt-5 text-gray-500 md:w-4/5">{productData.description}</p>

          <div className="flex flex-col gap-4 my-8">
            <p>Select Size</p>
            <div className="flex gap-2">
              {productData.size.map((item, index)=> (
                <button
                onClick={()=>setSize(item)}
                className={`border border-gray-200 text-xs rounded-sm py-2 px-4 bg-gray-100 cursor-pointer ${item === size ? 'bg-secondary text-white transition-all duration-250' : ''}`}
                key={index}>
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button
          onClick={()=>addToCart(productData._id,size)}
          className="bg-black text-white px-8 py-3 text-sm active:bg-gray-600 hover:bg-gray-800 rounded-sm cursor-pointer">
            Add to Cart
          </button>

          <hr className="mt-8 sm:w-4/5"/>

          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% Original Product</p>
            <p>Cash on delivery on this Product</p>
            <p>Easy return and exchange policy within 7 days</p>
          </div>
        </div>
      </div>

    </div>
  )
  : 
  <div className="opacity-0"></div>

}

export default Product