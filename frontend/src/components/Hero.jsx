import { assets } from "../data/assets"

const Hero = () => {
  return (
  <div className="relative flex flex-col md:flex-row items-center justify-center px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] bg-[url('./src/assets/hero-bg.jpg')] bg-cover bg-center lg:gap-40 md:gap-2 py-15 lg:py-0">

  {/* overlay */}
  <div className="absolute inset-0 bg-white/60"></div>

  {/* content must be above overlay */}
    <div className="relative z-10 flex flex-col md:flex-row items-center justify-center w-full">

      {/* hero left */}
      <div className="w-full text-center md:text-left md:w-1/2 py-10 sm:py-0">
        <h1 className="text-5xl lg:text-[55px] font-outfit font-bold lg:leading-16">
          Crafted by Hand. <br />
          Given from the Heart.
        </h1>

        <p className="font-quicksand text-sm lg:text-lg font-semibold text-body/80 mt-3">
          Bespoke greeting cards and aesthetic home decor designed to elevate life’s special milestones.
        </p>

        <div className="mt-10">
          <a className="btn-primary font-quicksand font-semibold">
            Visit Our Store
          </a>
        </div>
        
      </div>

      {/* hero right */}
      <img src={assets.hero_image} alt="" className="w-full sm:w-1/2" />

    </div>
  </div>
  )
}

export default Hero