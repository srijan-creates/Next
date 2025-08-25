import { MdNotificationsActive } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";
import { CaseStudyData } from "../../constants/CaseStudyData"; 
import { Link } from "react-router-dom";

const CaseStudy = () => {
  return (
    <span id="case-study">
    <div className="bg-secondary p-10">
      <div className="container mx-auto">
        <div className="md:mx-30">
          <div className="text-2xl inline-flex gap-2 mb-10 items-center bg-white text-secondary font-semibold rounded-lg p-2 animate-ease-in-up delay-300">
            <MdNotificationsActive className="text-yellow-400 animate-bounce" />
            Popular Case Study
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:justify-between lg:items-center mb-10">
            <span className="text-white text-2xl sm:text-3xl md:text-4xl font-semibold leading-snug lg:w-2/3">
              Discover Our Popular Case Study That We Globally Complete
            </span>
            <button className="cursor-pointer max-w-full sm:w-fit border-white border rounded-2xl p-5 font-semibold text-white text-center hover:bg-white hover:text-black transition-all duration-200 ease-in-out">
              View More Cases
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 place-items-center">
            {CaseStudyData.map((caseStudy) => (
              <div key={caseStudy.id} className="flex flex-col gap-4 py-10 px-4">
                <div className="w-full h-auto rounded-lg overflow-hidden">
                  <img
                    src={caseStudy.image}
                    alt={caseStudy.category}
                    className="w-full hover:scale-105 transition-all duration-200 object-cover object-center"
                  />
                </div>
                <div className="flex flex-col gap-2 text-white font-semibold w-full">
                  <span className="text-white font-normal text-sm sm:text-base">{caseStudy.category}</span>
                  <span className="group text-xl sm:text-2xl capitalize relative inline-block cursor-pointer transition-colors duration-300">
                    <Link to="/popular-services">
                    <span className="line-clamp-2">{caseStudy.description}</span>
                    </Link>
                    <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
                  </span>
                  <FaArrowRight className="-rotate-40 hover:rotate-0 transition-all cursor-pointer duration-300 transform group-hover:translate-x-2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    </span>
  );
};

export default CaseStudy;
