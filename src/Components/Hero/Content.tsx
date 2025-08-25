import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { head1, head2, head3 } from "../../constants/images";
import { Link } from "react-router-dom";

const Content = () => {
  const [phone, setPhone] = useState("");

  const handlePhoneChange = (events:React.ChangeEvent<HTMLInputElement>) => {
    let value = events.target.value;
    if (value === "") {
      setPhone("");
      return;
    }
    if (value.startsWith("+")) {
      value = "+" + value.slice(1).replace(/\D/g, "");
    } else {
      value = value.replace(/\D/g, "");
    }
    setPhone(value);
  };

  return (
    <div className="max-w-full m-10">
      <div className="flex flex-col gap-10 lg:flex-row lg:justify-between mt-16 max-w-[1200px] lg:mx-auto">
        <div className="flex flex-col gap-12">
          <div className="text-5xl font-semibold leading-tight text-left text-white lg:text-7xl lg:max-w-2xl animate-ease-in-up">
            We Take Care Your IT Solutions & Provide Best Services
          </div>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center">
            <button className="btn2 flex items-center gap-2 animate-ease-in-up delay-200 w-full sm:w-auto justify-center sm:justify-start">
              Get Started Now <FaArrowRight />
            </button>
            <div className="flex font-bold text-white items-center gap-2 hover:text-secondary transition-all duration-500 cursor-pointer animate-ease-in-up delay-200 w-full sm:w-auto justify-center sm:justify-start">
            <Link to="/popular-services">
              <span className="underline">View Services</span>
            
            </Link>

              <FaArrowRight />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center sm:items-center animate-ease-in-up delay-500">
            <div className="flex">
              {[head1, head2, head3].map((img, index) => (
                <div
                  key={index}
                  className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-[60px] lg:h-[60px] overflow-hidden rounded-full ${
                    index > 0 ? "-ml-3 sm:-ml-4" : ""
                  }`}
                >
                  <img
                    src={img}
                    alt="headshot"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="flex flex-col text-white justify-center gap-1 text-center sm:text-left">
          <span className="text-sm sm:text-base">Trusted by 1M+ people</span>
          <span className="text-sm sm:text-base">around the globe</span>
        </div>
          </div>
        </div>
        <div className="px-4 bg-white my-auto rounded-2xl hover:scale-105 transition-all delay-75 shadow-2xl">
          <div className="mb-5 p-10 flex flex-col gap-6 lg:w-[500px] justify-center animate-ease-in-up">
            <div className="flex flex-col gap-1">
              <p className="font-medium md:text-2xl">Get Consultations</p>
              <p className="text-accent text-sm sm:text-base mx-auto md:mx-0">
                Ready to Register Our Landsio Services
              </p>
            </div>

            <form className="flex flex-col gap-5 sm:gap-6 w-full">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-xl p-3 sm:p-4 focus:outline-none border border-accent/20"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-xl p-3 sm:p-4 focus:outline-none border border-accent/20"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full rounded-xl p-3 sm:p-4 focus:outline-none border border-accent/20"
                value={phone}
                onChange={handlePhoneChange}
                inputMode="tel"
              />

              <label className="flex items-start gap-3 text-xs sm:text-sm leading-snug sm:leading-normal">
                <input
                  type="checkbox"
                  className="mt-1 sm:mt-0 w-4 h-4 sm:w-5 sm:h-5 text-secondary border-gray-300 rounded focus:ring-blue-500"
                />
                <span>
                  I've read and agreed to{" "}
                  <span className="underline text-secondary cursor-pointer hover:text-primary transition-all duration-200">
                    Terms & Conditions
                  </span>
                </span>
              </label>

              <div className="flex justify-center sm:justify-start">
                <button className="btn2 flex items-center gap-2 justify-center text-sm sm:text-base">
                  Get Started Now <FaArrowRight />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Content;
