import { Link, NavLink } from "react-router-dom"
import { FaRegUser } from "react-icons/fa6";
import { GrBasket } from "react-icons/gr";
import { AiOutlineHeart } from "react-icons/ai";
import { RiMenu3Fill } from "react-icons/ri";
import { useState } from "react";
import { IoArrowBackSharp } from "react-icons/io5";


const Navbar = () => {

  const [visible, setVisible] = useState(false);

  return (
    <div className="flex items-center justify-between py-5 font-medium px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
      <Link to={'/'}>
        <span className="font-outfit text-primary text-2xl">Handmade Haven.</span>
      </Link>

      {/* Nav links */}
      <ul className='hidden md:flex gap-5 text-sm font-quicksand font-semibold text-body mt-2'>

        <NavLink to='/' className='flex flex-col items-center gap-1'>
          <p>HOME</p>
          <hr className='w-2/4 border-none h-0.5 bg-primary opacity-0 invible'/>
        </NavLink>

        <NavLink to='/greeting-card' className='flex flex-col items-center gap-1'>
          <p>GREETING CARDS</p>
          <hr className='w-2/4 border-none h-0.5 bg-primary  opacity-0 invible'/>
        </NavLink>

        <NavLink to='/home-and-deco' className='flex flex-col items-center gap-1'>
          <p>HOME & DECO</p>
          <hr className='w-2/4 border-none h-0.5 bg-primary  opacity-0 invible'/>
        </NavLink>

        <NavLink to='/contact' className='flex flex-col items-center gap-1'>
          <p>CONTACT</p>
          <hr className='w-2/4 border-none h-0.5 bg-primary opacity-0 invible'/>
        </NavLink>
        
      </ul>

      {/* Nav icons and button */}

     <div className='flex items-center gap-3 lg:gap-4'>
      <div className='group relative'>
       <FaRegUser className='w-5 h-5 cursor-pointer'/>

        {/* dropdown */}
        <div className='absolute right-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 transition-all duration-300'>
          <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-body font-quicksand rounded uppercase text-sm'>
            <p className='cursor-pointer hover:text-primary'>My Profile</p>
            <p className='cursor-pointer hover:text-primary'>Orders</p>
            <p className='cursor-pointer hover:text-primary'>Logout</p>
          </div>
        </div>
      </div>

      <AiOutlineHeart className='w-6 h-6 cursor-pointer'/>

      <Link to='/cart' className='relative'>
       <GrBasket className='w-5 h-5 cursor-pointer min-w-5'/>
       <p className='absolute -bottom-1.5 -right-1.5 w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[9px]'>9</p>
      </Link>

      <RiMenu3Fill
      onClick={()=> setVisible(true)}
      className='w-6 h-6 cursor-pointer md:hidden ml-5'/>

     </div>

     {/* sidebar menu for mobile */}
     <div className={`absolute z-100 top-0 bottom-0 right-0 overflow-hidden bg-white transition-all duration-400 font-primary ${visible ? 'w-full' : 'w-0'}`}>
      <div className='flex flex-col text-gray-600'>
        <div onClick={()=> setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer mt-4'>
          <IoArrowBackSharp className='h-5 w-5'/>
          <p className="font-primary text-lg">Back</p>
        </div>

        <NavLink onClick={()=> setVisible(false)} to='/' className='py-4 pl-6 border-b border-gray-300 hover:text-gray-500 mt-8'>
            <p>HOME</p>
          </NavLink>

          <NavLink onClick={()=> setVisible(false)} to='/greeting-card' className='py-4 pl-6 border-b border-gray-300 hover:text-gray-500'>
          <p>GREETING CARDS</p>
          </NavLink>

          <NavLink onClick={()=> setVisible(false)} to='/home-and-deco' className='py-4 pl-6 border-b border-gray-300 hover:text-gray-500'>
          <p>HOME & DECO</p>
          </NavLink>

          <NavLink onClick={()=> setVisible(false)} to='/about' className='py-4 pl-6 border-b border-gray-300 hover:text-gray-500'>
            <p>ABOUT</p>
          </NavLink>

          <NavLink onClick={()=> setVisible(false)} to='/contact' className='py-4 pl-6 border-b border-gray-300 hover:text-gray-500'>
            <p>CONTACT</p>
          </NavLink>

      </div>
     </div>

    </div>
  )
}

export default Navbar