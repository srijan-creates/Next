import { Link } from "react-router-dom";

const HoverServices = () => {
  return (
    <div className="shadow-2xl bg-white w-60 grid grid-rows-2 divide-y divide-accent text-black">
      <div className="flex items-center h-12 px-5 hover:bg-secondary hover:text-white cursor-pointer transition">
        <Link to="/#services" className="w-full h-full flex items-center">
          <p>Services</p>
        </Link>
      </div>
      <div className="flex items-center h-12 px-5 hover:bg-secondary hover:text-white cursor-pointer transition">
        <Link to="/popular-services" className="w-full h-full flex items-center">
          <p>Popular Services</p>
        </Link>
      </div>
    </div>
  );
};

export default HoverServices;
