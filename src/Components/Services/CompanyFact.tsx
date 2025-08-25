import CountUp from "react-countup";
import { MdNotificationsActive } from "react-icons/md";

const CompanyFact = () => {
  return (
    <div className="bg-secondary/20 py-10 sm:py-12 md:py-16 px-3 sm:px-6 md:px-8">
      <div className="flex flex-col items-center gap-6 sm:gap-10">
        <div className="bg-white inline-flex items-center gap-2 text-lg sm:text-xl font-semibold text-secondary rounded-md py-1.5 px-3 animate-ease-in-up delay-300">
          <MdNotificationsActive className="text-yellow-400 animate-bounce" />
          <span>Company Fun Fact</span>
        </div>
        <span className="text-2xl sm:text-3xl font-bold text-center">
          Learn Our Company Statistics
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="w-full max-w-[250px]">
            <div className="group min-h-[280px] bg-secondary/10 rounded-xl flex flex-col justify-between gap-3 p-6 hover:text-white hover:bg-secondary transition-colors duration-300">
              <span className="text-3xl sm:text-4xl font-semibold">
                <CountUp end={98} duration={4} suffix="%" />
              </span>
              <span className="text-accent border-b border-dashed pb-4 group-hover:text-white">
                Average Conversion Rate
              </span>
              <span className="text-sm sm:text-base text-accent group-hover:text-white">
                Sed perspiciatis unde omnis este natus sit volupta
              </span>
            </div>
          </div>

          <div className="w-full max-w-[250px]">
            <div className="min-h-[280px] text-white rounded-xl flex flex-col justify-between gap-3 p-6 bg-secondary transition-colors duration-300">
              <span className="text-3xl sm:text-4xl font-semibold">
                <CountUp end={35} duration={4} suffix="m+" />
              </span>
              <span className="border-b border-dashed pb-4">Traffic Generated</span>
              <span className="text-sm sm:text-base text-white">
                Sed perspiciatis unde omnis este natus sit volupta
              </span>
            </div>
          </div>

          <div className="w-full max-w-[250px]">
            <div className="group min-h-[280px] bg-secondary/10 rounded-xl flex flex-col justify-between gap-3 p-6 hover:text-white hover:bg-secondary transition-colors duration-300">
              <span className="text-3xl sm:text-4xl font-semibold">
                <CountUp end={97} duration={4} suffix="%" />
              </span>
              <span className="text-accent border-b border-dashed pb-4 group-hover:text-white">
                Positive Customer Review
              </span>
              <span className="text-sm sm:text-base text-accent group-hover:text-white">
                Sed perspiciatis unde omnis este natus sit volupta
              </span>
            </div>
          </div>

          <div className="w-full max-w-[250px]">
            <div className="group min-h-[280px] bg-secondary/10 rounded-xl flex flex-col justify-between gap-3 p-6 hover:text-white hover:bg-secondary transition-colors duration-300">
              <span className="text-3xl sm:text-4xl font-semibold">
                <CountUp end={92} duration={4} suffix="%" />
              </span>
              <span className="text-accent border-b border-dashed pb-4 group-hover:text-white">
                Professional Team Members
              </span>
              <span className="text-sm sm:text-base text-accent group-hover:text-white">
                Sed perspiciatis unde omnis este natus sit volupta
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyFact;
