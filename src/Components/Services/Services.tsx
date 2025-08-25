import { GrPersonalComputer, GrServices } from "react-icons/gr";
import { MdNotificationsActive, MdOutlineDisplaySettings } from "react-icons/md";
import { blogIm1, card3, studyImg1, studyImg2 } from "../../constants/images";
import { FaArrowRight } from "react-icons/fa";
import { GiLightBulb } from "react-icons/gi";
import Member from "./Member";
import CompanyFact from "./CompanyFact";

const Services = () => {
  return (
    <span id="services">
     <div className=" bg-secondary/10 py-12"> 
       <div className="max-w-7xl mx-auto px-5">
        <div className="">
          <div className="flex flex-col items-center gap-12">
            <div className="flex items-center gap-2 bg-white rounded-lg py-2 px-4 animate-ease-in-up delay-300 font-semibold text-secondary text-2xl">
              <MdNotificationsActive className="text-yellow-400 animate-bounce" />
              Popular Services
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold leading-tight max-w-2xl text-center">
              We Provide Best Quality Service For Your Business
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
              <div className="group bg-secondary/10 rounded-3xl border border-secondary/15 hover:bg-secondary hover:text-white transition-all duration-500 p-10 flex flex-col justify-center gap-10 my-10">
                <GrServices
                  size={56}
                  className="text-secondary group-hover:text-white"
                />
                <span className="text-2xl font-semibold text-center">
                  Data Center And Cloud Services
                </span>
                <div className="w-48 h-48 overflow-hidden rounded-full mx-auto">
                  <img
                    src={blogIm1}
                    alt="Service 1"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="flex items-center gap-2 font-bold cursor-pointer">
                  Read More <FaArrowRight />
                </div>
              </div>

              <div className="group text-white bg-secondary rounded-3xl p-10 flex flex-col justify-center gap-10 my-10">
                <GrPersonalComputer size={56} className="" />
                <span className="text-2xl font-semibold text-center">
                  Web Development Software Renew
                </span>
                <div className="w-48 h-48 overflow-hidden rounded-full mx-auto">
                  <img
                    src={studyImg2}
                    alt="Service 2"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="flex items-center gap-2 font-bold cursor-pointer">
                  Read More <FaArrowRight />
                </div>
              </div>

              <div className="group bg-secondary/10 rounded-3xl border border-secondary/15 hover:bg-secondary hover:text-white transition-all duration-500 p-10 flex flex-col justify-center gap-10 my-10">
                <MdOutlineDisplaySettings
                  size={56}
                  className="text-secondary group-hover:text-white"
                />
                <span className="text-2xl font-semibold text-center">
                  IT Management Machine Learning
                </span>
                <div className="w-48 h-48 overflow-hidden rounded-full mx-auto">
                  <img
                    src={studyImg1}
                    alt="Service 3"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="flex items-center gap-2 font-bold cursor-pointer">
                  Read More <FaArrowRight />
                </div>
              </div>

              <div className="group bg-secondary/10 rounded-3xl border border-secondary/15 hover:bg-secondary hover:text-white transition-all duration-500 p-10 flex flex-col justify-center gap-10 my-10">
                <GiLightBulb
                  size={56}
                  className="text-secondary group-hover:text-white"
                />
                <span className="text-2xl font-semibold text-center">
                  Digital Product UI/UX Design
                </span>
                <div className="w-48 h-48 overflow-hidden rounded-full mx-auto">
                  <img
                    src={card3}
                    alt="Service 4"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="flex items-center gap-2 font-bold cursor-pointer">
                  Read More <FaArrowRight />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-full sm:max-w-md md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto aspect-video overflow-hidden shadow-lg rounded relative group bg-black my-12">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0&modestbranding=1&controls=1"
    title="Company Services Video"
    allow="encrypted-media"
    allowFullScreen
  ></iframe>
</div>


      </div>
     </div>

      <Member />
      <CompanyFact />
    </span>
  );
};

export default Services;
