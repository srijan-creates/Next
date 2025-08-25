import { screenshot1, screenshot2, screenshot3 } from "../../../constants/images";

const HoverHome = () => {
  return (
    <div className="bg-white shadow-2xl p-5 w-full ">
      <div className="flex justify-around gap-5">
        <div className="flex flex-col gap-5 items-center justify-center">
          <div className="relative group w-80 h-52 overflow-hidden rounded shadow">
            <img
              src={screenshot1}
              alt="screenshot 1"
              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
            <button className="absolute inset-0 bg-black bg-opacity-50 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              Home 1
            </button>
          </div>
          <span className="text-black">Home 1</span>
        </div>

        <div className="flex flex-col gap-5 items-center justify-center">
          <div className="relative group w-80 h-52 overflow-hidden rounded shadow">
            <img
              src={screenshot2}
              alt="screenshot 2"
              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
            <button className="absolute inset-0 bg-black bg-opacity-50 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              Home 2
            </button>
          </div>
          <span className="text-black">Home 2</span>
        </div>

        <div className="flex flex-col gap-5 items-center justify-center">
          <div className="relative group w-80 h-52 overflow-hidden rounded shadow">
            <img
              src={screenshot3}
              alt="screenshot 3"
              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
            <button className="absolute inset-0 bg-black bg-opacity-50 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              Home 3
            </button>
          </div>
          <span className="text-black">Home 3</span>
        </div>
      </div>
    </div>
  );
};

export default HoverHome;
