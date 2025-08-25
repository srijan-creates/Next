import { img1 } from "../../constants/images";
import CardSection from "./CardSection";
import Content from "./Content";

const Hero = () => {
  return (
    
    <div className="relative">
      <div className="max-w-full p-5 overflow-hidden bg-cover bg-no-repeat">
        <img
          src={img1}
          alt="Office"
          className="absolute inset-0 w-full h-full object-cover brightness-50 -z-10"
        />
      </div>
      <div>
        <Content />
      </div>
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 w-full h-1/3 bg-gradient-to-b from-primary/0 to-primary/40 blur-3xl" />
        <div className="absolute top-1/4 w-full h-1/3 bg-gradient-to-b from-primary/40 to-primary/60 blur-2xl" />
        <div className="absolute top-1/2 w-full h-1/3 bg-gradient-to-b from-primary/60 to-primary/80 blur-xl" />
      </div>
      <CardSection />
    </div>
  );
};

export default Hero;
