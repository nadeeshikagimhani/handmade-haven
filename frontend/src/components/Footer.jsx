import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] bg-bg">

      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-20 text-sm pt-10">
        <div>
          <Link to={'/'}>
          <span className="font-outfit text-xl font-semibold text-primary">Handmade Haven.</span>
          </Link>
          <p className="w-full md:w-2/3 text-gray-600 mt-4 font-quicksand font-semibold">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae
          </p>
        </div>

        <div>
          <p className="text-xl font-outfit font-semibold mb-5">COMPANY</p>

          <ul className="flex flex-col gap-1 text-gray-600 font-quicksand font-semibold">
            <li>Home</li>
            <li>Greeting Cards</li>
            <li>Home & Deco</li>
            <li>Contact Us</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div>
         <p className="text-xl font-outfit font-semibold mb-5">GET IN TOUCH</p>
         <ul className="flex flex-col gap-1 text-gray-600 font-quicksand font-semibold">
            <li>+00 876 765 789</li>
            <li>contact.forever@gmail.com</li>
          </ul>
        </div>
      </div>

      <div>
        <hr className="h-px bg-gray-300 border-0"/>
        <p className="py-5 text-sm text-left md:text-center text-body/70 font-quicksand font-semibold">
        © 2026 Handmade Haven | All Rights Reserved | Website Designed by <b>Nadeeshika.</b>
        </p>
      </div>

    </div>
  )
}

export default Footer