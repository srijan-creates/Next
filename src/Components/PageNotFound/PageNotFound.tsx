import { IoIosArrowForward } from "react-icons/io";
import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-primary to-secondary flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-16 xl:px-32 py-8 md:py-12 lg:py-16">
      <div className="w-full max-w-4xl flex flex-col items-center text-white">
        <div className="flex flex-col items-center gap-4 md:gap-6 mb-8 md:mb-12">
          <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-center">
            Error 404
          </span>
          <div className="flex flex-wrap justify-center items-center text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl gap-1 md:gap-2">
            <span>Home</span>
            <IoIosArrowForward className="text-secondary text-sm md:text-base lg:text-lg xl:text-xl" />
            <span>Error 404</span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6 md:gap-8 lg:gap-10 text-center">
          <span className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold">404</span>
          <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium">
            Oops! Page Not Found
          </span>
          <span className="text-sm sm:text-base md:text-lg lg:text-xl text-center leading-relaxed max-w-md md:max-w-lg lg:max-w-xl">
            The page you are looking for might have been removed or is
            temporarily unavailable.
          </span>
          <div className="mt-4 md:mt-6">
            <Link to="/">
              <button className="btn2 px-4 py-2 md:px-6 md:py-3 text-sm md:text-base lg:text-lg font-medium rounded-lg transition-all duration-300 hover:scale-105">
                Go back to homepage
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageNotFound;
