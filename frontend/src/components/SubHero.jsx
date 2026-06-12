import SearchBar from "./SearchBar";
import Title from "./Title"


const SubHero = ({title1, title2, description}) => {
  return (
  <div className="relative flex flex-col md:flex-row items-center justify-center px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] bg-[url('./src/assets/hero-bg.jpg')] bg-cover bg-top-left lg:gap-40 md:gap-2 py-15">

  {/* overlay */}
  <div className="absolute inset-0 bg-white/70 shadow-[0_20px_30px_rgba(0,0,0,0.08)]"></div>

  {/* content must be above overlay */}
    <div className="relative z-10 items-center justify-center w-full">

    <div className="text-center">
      <Title text1={title1} text2={title2}/>
      <p className="flex items-center mx-auto font-secondary font-medium text-body text-[14px] w-full lg:w-1/2 lg:text-[16px]">{description}</p>

      {/* serach bar */}
      <SearchBar/>
    </div>

    </div>
  </div>
  )
}

export default SubHero