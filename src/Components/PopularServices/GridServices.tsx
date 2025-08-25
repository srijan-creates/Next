import { MdNotificationsActive } from "react-icons/md";
import { servicesData } from "./servicesData";

const GridServices = () => {
  return (
    <>
    <div className="bg-gradient-to-r from-primary to-secondary flex flex-col justify-center py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col gap-8 md:gap-10 lg:gap-12 items-center justify-center">
          <div className="flex items-center justify-center gap-2 bg-white rounded-lg p-2 animate-ease-in-up delay-300 font-semibold text-secondary text-lg md:text-xl lg:text-2xl">
            <MdNotificationsActive className="text-yellow-400 animate-bounce" />
            Popular Services
          </div>
          <span className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold text-center text-white leading-tight px-4 md:px-8 lg:px-12">
            We Provide Best Digital Marketing service to build an modern &
            professional service for clients
          </span>
          <div className="max-w-5xl">
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 lg:gap-12">
              {servicesData.map((service, index) => (
                <div 
                  key={service.id} 
                  className="bg-primary flex flex-col group items-center justify-center gap-3 md:gap-4 rounded-2xl p-4 md:p-5 hover:bg-secondary hover:text-white transition-all duration-300 aspect-square animate-ease-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <service.icon size={40} className="text-white md:w-14 group-hover:animate-bounce md:h-14"/>
                  <span className="text-white text-lg md:text-xl lg:text-2xl text-center">{service.title}</span>
                  <span className="text-accent text-center group-hover:text-white text-sm md:text-base">{service.description}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default GridServices