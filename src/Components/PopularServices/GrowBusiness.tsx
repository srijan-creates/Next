import { ServicesImg1 } from "../../constants/images";
import { MdNotificationsActive } from "react-icons/md";
import { IoIosArrowForward } from "react-icons/io";
import CountUp from "react-countup";
import { Link } from "react-router-dom";

export const GrowBusiness = () => {
  return (
    <>
    <div className="bg-secondary/20 ">
      
      <div className="bg-gradient-to-r from-primary to-secondary px-4 sm:px-6 md:px-8 lg:px-16 xl:px-32 py-6 md:py-12 lg:py-30 border-b border-accent/20">
        <div className="flex flex-col items-center gap-3 text-white md:gap-5">
          <span className="text-3xl md:text-5xl lg:text-6xl font-semibold text-center">
            Popular Services
          </span>
          <div className="flex justify-center items-center text-sm md:text-lg lg:text-2xl gap-2">
            <Link to="/">
            <span className="hover:text-secondary">Home</span>
            </Link>
            <IoIosArrowForward className="text-secondary" />
            <Link to="/popular-services">
            <span className="hover:text-secondary">Our Services</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center px-4 sm:px-6 md:px-8 lg:px-16 xl:px-32 py-6 md:py-12 lg:py-20 gap-8 lg:gap-12">
        <div className="flex justify-center items-center h-full">
          <div className="w-full max-w-[300px] md:max-w-[400px] lg:w-[500px] h-[300px] md:h-[400px] lg:h-[600px] overflow-hidden rounded-lg lg:rounded-none flex items-center">
            <img
              src={ServicesImg1}
              alt="Business growth"
              className="w-full h-full object-center object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col justify-center h-full">
          <div className="flex flex-col gap-6 md:gap-8 lg:gap-10 pb-10 md:pb-15 lg:pb-20 border-b border-accent/20">
            <div className="flex items-center justify-center lg:justify-start gap-2 bg-white rounded-lg p-2 animate-ease-in-up delay-300 font-semibold text-secondary text-lg md:text-xl lg:text-2xl w-fit">
              <MdNotificationsActive className="text-yellow-400 animate-bounce" />
              Grow Your Business
            </div>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-medium text-center lg:text-left">
              Innovative Business Increase and Branding Solutions
            </h3>
            <span className="text-accent text-center lg:text-left text-sm md:text-base">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
              quae ab illo inventore veritatis et quasi architecto beatae vitae
              dicta.
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 py-10 md:py-15 lg:py-20">
            <div className="text-center">
              <div className="flex flex-col gap-2 md:gap-4 justify-center">
                <span className="text-secondary font-bold text-4xl md:text-5xl lg:text-6xl">
                  <CountUp end={85} duration={2.5} suffix="%" />
                </span>
                <span className="text-accent text-sm md:text-base">
                  Increase Sales
                </span>
              </div>
            </div>
            <div className="text-center">
              <div className="flex flex-col gap-2 md:gap-4 justify-center">
                <span className="text-secondary font-bold text-4xl md:text-5xl lg:text-6xl">
                  <CountUp end={15} duration={2.5} suffix="%" />
                </span>
                <span className="text-accent text-sm md:text-base">
                  Reduced Losses
                </span>
              </div>
            </div>
            <div className="text-center">
              <div className="flex flex-col gap-2 md:gap-4 justify-center">
                <span className="text-secondary font-bold text-4xl md:text-5xl lg:text-6xl">
                  <CountUp end={93} duration={2.5} suffix="%" />
                </span>
                <span className="text-accent text-sm md:text-base">
                  Business Growth
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      </div>    
      </>
  );
};
