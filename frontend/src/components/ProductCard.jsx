import { useContext } from "react"
import { ShopContext } from "../context/ShopContext"
import { Link } from "react-router-dom";
import { CiHeart } from "react-icons/ci";


const ProductCard = ({ id, image, name, price }) => {

  const { currency } = useContext(ShopContext);

  return (
    <Link
    className="cursor-pointer"
    to={`/product/${id}`}>
      <div className="group">

        {/* image section */}
        <div className="relative overflow-hidden rounded-lg bg-[#f5f5f5]">

          <img
            src={image[0]}
            alt={name}
            className="w-full h-full hover:scale-110 transition ease-in-out object-cover duration-500 group-hover:scale-105"
          />

          {/* wishlist button */}
          <button className="absolute top-5 right-5 bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:scale-110 transition">
            <CiHeart size={22} strokeWidth={1} />
          </button>
        </div>

        {/* content */}
        <div className="text-center mt-6">

          <h4 className="text-[14px] lg:text-[16px] lg:max-w-50 mx-auto font-secondary leading-tight font-medium text-heading">
            {name}
          </h4>

          <p className="text-[17px] font-secondary font-bold mt-2 text-body">
            {currency} {price}
          </p>

        </div>

      </div>
    </Link>
  )
}

export default ProductCard