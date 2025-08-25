import { FaArrowRight, FaStar } from "react-icons/fa";
import { aboutImg, aboutImg2, head1 } from "../../constants/images";
import { IoMdCheckmark } from "react-icons/io";
import { MdNotificationsActive } from "react-icons/md";

const About = () => {
  return (
    <section id="about">
      <div className="bg-secondary/20 py-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-24 lg:flex-row justify-center">
          
          <div className="flex flex-col gap-8 lg:flex-row relative items-center">
            <div className="w-[300px] h-[400px] md:w-[350px] md:h-[500px] overflow-hidden rounded-2xl animate-ease-in-up delay-300">
              <img src={aboutImg} alt="Portrait Image" className="w-full h-full object-cover object-center" />
            </div>
            <div className="w-[300px] h-[400px] md:w-[300px] md:h-[600px] overflow-hidden rounded-2xl animate-ease-in-up delay-200">
              <img src={aboutImg2} alt="Portrait Image" className="w-full h-full object-cover object-center" />
            </div>
            <div className="font-semibold text-white rounded-lg py-2 px-6 max-w-fit bg-secondary flex flex-col gap-1 items-center lg:-rotate-10 lg:flex-row lg:px-2 lg:py-4 lg:absolute lg:bottom-10 lg:left-5 lg:text-2xl">
              25+ Years of Experience
              <FaStar />
              Awards Winning Company
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="max-w-fit inline-flex items-center gap-2 bg-white rounded-lg py-2 px-4 animate-ease-in-up delay-300 font-semibold text-secondary text-2xl">
              <MdNotificationsActive className="text-yellow-400 animate-bounce" />
              About Company
            </div>

            <div className="flex flex-col gap-6">
              <h2 className="text-4xl font-semibold leading-tight text-balance lg:text-left text-center">
                Preparing Your Success Trusted IT Services
              </h2>
              <p className="text-accent lg:text-left text-center">
                Sed ut perspiciatis unde omnis iste natus error sit volupta
                temes accusantium doloremque laudantium, totam rem
              </p>
            </div>

            <ul className="flex flex-col gap-6">
              <li className="flex items-center gap-2">
                <IoMdCheckmark className="text-secondary text-2xl" />
                Connect with leads with zero hassle.
              </li>
              <li className="flex items-center gap-2">
                <IoMdCheckmark className="text-secondary text-2xl" />
                Take quick payments direct from meetings
              </li>
              <li className="flex items-center gap-2">
                <IoMdCheckmark className="text-secondary text-2xl" />
                Take quick payments direct from meetings
              </li>
            </ul>

            <div className="flex flex-col gap-8 items-start">
              <button className="btn2 flex items-center gap-2">
                Learn More Us <FaArrowRight />
              </button>
              <div className="flex items-center gap-6">
                <div className="w-[60px] h-[60px] overflow-hidden rounded-full animate-ease-in-up delay-300">
                  <img src={head1} alt="Headshot" className="w-full h-full object-cover" />
                </div>
                <div className="flex font-bold gap-1 animate-ease-in-up delay-300">
                  <span>Lucas J. Swe /</span>
                  <span className="text-accent">CO Founder</span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default About;
