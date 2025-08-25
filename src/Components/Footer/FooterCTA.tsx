import { Link } from "react-router-dom"

const FooterCTA = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
            <div className="text-2xl md:text-3xl lg:text-4xl text-white text-center lg:text-left">
              Let's Discussed About{" "}
              <span className="text-secondary"> Your Projects</span>
            </div>
            <div className="flex-shrink-0">
              <Link to="/contact">
              <button className="bg-secondary w-full max-w-xs rounded-2xl py-3 px-6 md:px-12 font-semibold text-white justify-center cursor-pointer hover:bg-white hover:text-black transition-all duration-200 ease-in-out">
                Get Started
              </button>
              </Link>
            </div>
          </div>
  )
}

export default FooterCTA