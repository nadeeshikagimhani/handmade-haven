import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { FiSearch } from "react-icons/fi";

const SearchBar = () => {

  const {search, setSearch} = useContext(ShopContext);


  return (
    <div className="flex flex-row mx-auto items-center justify-between w-full lg:w-1/2 border border-gray-300 px-4 py-3 rounded-lg mt-16">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search item here..."
          className="w-full bg-transparent outline-none font-quicksand font-medium tracking-wide text-body text-sm"
        />
        <FiSearch className="w-5 h-5 text-gray-500 cursor-pointer"/>
      </div>
  )
}

export default SearchBar