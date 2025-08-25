import Slider from "react-slick"; 
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { head2 } from "../../constants/images";
import { FaDropbox } from "react-icons/fa";

const Carousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: "ease-in-out",
    adaptiveHeight: true,
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-6">
      <Slider {...settings}>
        <div className="w-full overflow-hidden">
          <div className="max-w-4xl mx-10"> 
            <p className="text-2xl text-justify leading-relaxed">
              We denounce with right indignation dislike men who are so beguile
              and demoralized by the charms of pleasure of the moment, so blinded
              by desire cannot foresee.
            </p>
          </div>
          <span className="border mx-2 my-10 border-accent/20 block"></span>
          <div className="flex items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-7 items-center">
              <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0"> 
                <img
                  src={head2}
                  alt="Image"
                  className="w-full h-full object-center object-cover"
                />
              </div>
              <div className="flex justify-between items-center">
                <div className="font-bold text-2xl leading-tight text-center sm:text-left">
                  Lucas J. Swe <span className="text-xl font-medium">/ CO Founder</span>
                </div>
              </div>
            </div>
            <FaDropbox size={56} />
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <div className="max-w-4xl mx-10"> 
            <p className="text-2xl text-justify leading-relaxed">
              We denounce with right indignation dislike men who are so beguile
              and demoralized by the charms of pleasure of the moment, so blinded
              by desire cannot foresee.
            </p>
          </div>
          <span className="border mx-2 my-10 border-accent/20 block"></span>
          <div className="flex items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-7 items-center">
              <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0"> 
                <img
                  src={head2}
                  alt="Image"
                  className="w-full h-full object-center object-cover"
                />
              </div>
              <div className="flex justify-between items-center">
                <div className="font-bold text-2xl leading-tight text-center sm:text-left">
                  Lucas J. Swe <span className="text-xl font-medium">/ CO Founder</span>
                </div>
              </div>
            </div>
            <FaDropbox size={56} />
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <div className="max-w-4xl mx-10"> 
            <p className="text-2xl text-justify leading-relaxed">
              We denounce with right indignation dislike men who are so beguile
              and demoralized by the charms of pleasure of the moment, so blinded
              by desire cannot foresee.
            </p>
          </div>
          <span className="border mx-2 my-10 border-accent/20 block"></span>
          <div className="flex items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-7 items-center">
              <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0"> 
                <img
                  src={head2}
                  alt="Image"
                  className="w-full h-full object-center object-cover"
                />
              </div>
              <div className="flex justify-between items-center">
                <div className="font-bold text-2xl leading-tight text-center sm:text-left">
                  Lucas J. Swe <span className="text-xl font-medium">/ CO Founder</span>
                </div>
              </div>
            </div>
            <FaDropbox size={56} />
          </div>
        </div>
      </Slider>
    </div>
  );
};

export default Carousel;
