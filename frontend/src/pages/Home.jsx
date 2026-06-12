import BestSellers from "../components/BestSellers"
import CategoryDisplay from "../components/CategoryDisplay"
import FeaturedSection from "../components/FeaturedSection"
import Hero from "../components/Hero"
import LatestCollection from "../components/LatestCollection"

const Home = () => {
  return (
    <div>
      <Hero />
      <CategoryDisplay/>
      <LatestCollection />
      <BestSellers />
      <FeaturedSection />
    </div>
    
  )
}

export default Home