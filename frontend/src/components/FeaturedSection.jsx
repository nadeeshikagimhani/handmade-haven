import { FaRegGem } from "react-icons/fa";
import { TbTruckReturn } from "react-icons/tb";
import { MdSupportAgent } from "react-icons/md";


const FeaturedSection = () => {
  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] mt-40">
      <div className="flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 lg:gap-16 text-center text-xs sm:text-sm md:text-base">
        <div>
          <FaRegGem className="w-10 h-10 m-auto mb-5 text-primary" />
          <p className="font-semibold font-primary text-[18px] lg:text-[20px]">100% Artisan Handmade</p>
          <p className="text-body font-secondary font-medium text-[14px] lg:text-[16px] mt-4 leading-6">No assembly lines here. Every single piece in our store is individually hand-molded, stitched, or assembled by skilled local hands, making your purchase truly one-of-a-kind.</p>
        </div>

        <div>
          <MdSupportAgent className="w-10 h-10 m-auto mb-5 text-primary" />
          <p className="font-semibold font-primary text-[18px] lg:text-[20px]">Dedicated Care Support</p>
          <p className="text-body font-secondary font-medium text-[14px] lg:text-[16px] mt-4 leading-6">Have a question about a custom wedding order or a specific ceramic glaze? Our human-first support team is here to help you every step of the way with warm, prompt assistance.</p>
        </div>

        <div>
          <TbTruckReturn className="w-10 h-10 m-auto mb-5 text-primary" />
          <p className="font-semibold font-primary text-[18px] lg:text-[20px]">7-Day Easy Returns</p>
          <p className="text-body font-secondary font-medium text-[14px] lg:text-[16px] mt-4 leading-6">Not entirely in love with your choice? No worries. We offer a hassle-free 7-day return and exchange window on all non-customized items to ensure you shop with absolute peace of mind.</p>
        </div>
      </div>
    </div>
  )
}

export default FeaturedSection