import  { useState } from "react";
import { Link } from "react-router-dom";

const HoverPages = () => {
  const [hoveringTeam, setHoveringTeam] = useState(false);

  return (
    <div className="shadow-2xl bg-white w-60 grid grid-rows-2 divide-y divide-accent text-black">
      
      <div
        className="flex items-center justify-between h-12 px-5 hover:bg-secondary hover:text-white cursor-pointer relative"
        onMouseEnter={() => setHoveringTeam(true)}
        onMouseLeave={() => setHoveringTeam(false)}
      >
        <Link to="/#member" className="w-full h-full flex items-center">
          <p>Team</p>
        </Link>

        <div
          className={`
            absolute left-full top-0 bg-white w-60 shadow-lg divide-accent z-50
            transition-all duration-300 ease-in-out
            transform ${hoveringTeam ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}
          `}
        >
          
        </div>
      </div>
      <div className="flex items-center h-12 px-5 hover:bg-secondary hover:text-white cursor-pointer transition">
        <a href="/#pricing" className="w-full h-full flex items-center">
          <p>Pricing Table</p>
        </a>
      </div>
    </div>
  );
};

export default HoverPages;
