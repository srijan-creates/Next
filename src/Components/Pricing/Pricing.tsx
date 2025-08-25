import { MdNotificationsActive } from "react-icons/md";
import GeneralPlan from "./GeneralPlan";
import BusinessPlan from "./BusinessPlan";
import ProfessionalPlan from "./ProfessionalPlan";

const Pricing = () => {
  return (
    <span id="pricing">
      <div className="bg-secondary/20 px-4 py-10 sm:px-8 md:px-12 lg:px-20 xl:px-32 flex flex-col gap-10">
        <div className="flex bg-white rounded-lg w-fit mx-auto">
          <div className="flex gap-2 items-center text-2xl font-semibold text-secondary rounded-lg p-2 animate-ease-in-up delay-300">
            <MdNotificationsActive className="text-yellow-400 animate-bounce" />
            Pricing Package
          </div>
        </div>

        <span className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-center">
          Popular Pricing For IT Consulting
        </span>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 mx-auto">
          <GeneralPlan />
          <BusinessPlan />
          <ProfessionalPlan />
        </div>
      </div>
    </span>
  );
};

export default Pricing;
