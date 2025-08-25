import { head1 } from "../../constants/images";
import Slider from "./Slider";

const Testimonials = () => {
  return (
    <span id="testimonials">
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 sm:p-20 md:p-20 w-full max-w-7xl mx-auto">
      <div className="p-4 sm:p-5">
        <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-50 md:h-50 rounded-full overflow-hidden relative z-10">
          <img src={head1} alt="Image" className="w-full h-full object-cover object-center" />
        </div>
      </div>
      <div className="col-span-1 sm:col-span-2 mb-7">
        <Slider />
      </div>
    </div>
    </span>
  );
};

export default Testimonials;