import { BiSolidSkipNextCircle } from "react-icons/bi";
import { IoIosCloseCircle } from "react-icons/io";
import { Link } from "react-router-dom";

const HamburgerMenuHeader = ({ onClose }: { onClose: () => void }) => (
  <div className="flex items-center justify-between text-black font-bold text-xl sm:text-2xl">
    <Link to="/">
    <div className="flex items-center gap-2">
      <BiSolidSkipNextCircle size={18} className="sm:w-5 sm:h-5" />
      <h1>Next</h1>
    </div></Link>
    <IoIosCloseCircle
      size={20}
      className="text-blue cursor-pointer sm:w-6 sm:h-6"
      onClick={onClose}
    />
  </div>
);

export default HamburgerMenuHeader; 