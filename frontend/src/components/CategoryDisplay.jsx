import { assets } from '../data/assets'

const CategoryDisplay = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-center px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] lg:gap-8 md:gap-6 gap-6 py-20">

       <div className='bg-primary rounded-lg flex flex-col sm:flex-row items-center justify-center px-6 py-4 gap-0 sm:gap-8 overflow-hidden w-full lg:w-1/2'>
        <div className='lg:ml-6'>
        <h2>Best Handmade Notes for Heartfelt Moments.</h2>
        <div className="flex items-center gap-2 mt-4">
          <p className="w-8 md:w-11 h-0.5 bg-secondary"></p>
          <p className="font-medium text-sm md:text-base">Greeting Cards</p>
        </div>
        <button className='btn-underline mt-6'>SHOP NOW</button>
        </div>
        <div className='hidden sm:block'>
          <img src={assets.category_1} alt='' className='sm:rotate-20 mt-5 lg:mt-20 w-50 h-50 object-cover'/>
        </div>
      </div>


      <div className='bg-primary rounded-lg flex flex-col sm:flex-row items-center justify-center px-6 py-4 gap-0 sm:gap-8 overflow-hidden w-full lg:w-1/2'>
        <div className='lg:ml-6'>
        <h2>Artisan Accents for Aesthetic Spaces.</h2>
        <div className="flex items-center gap-2 mt-4">
          <p className="w-8 md:w-11 h-0.5 bg-secondary"></p>
          <p className="font-medium text-sm md:text-base">Home & Decos</p>
        </div>
        <button className='btn-underline mt-6'>SHOP NOW</button>
        </div>
        <div className='hidden sm:block'>
          <img src={assets.category_2} alt='' className='sm:rotate-20 mt-5 lg:mt-20 w-50 h-50 object-cover'/>
        </div>
      </div>

      

    </div>
  )
}

export default CategoryDisplay