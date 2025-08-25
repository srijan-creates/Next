import { BiSolidSkipNextCircle } from "react-icons/bi";
import  ResponsiveHamburgerMenu  from "./ResponsiveHamburgerMenu";
import { Link } from "react-router-dom";

const ResponsiveNavbar = () => {
  return (
    <div className="flex shadow-xl lg:hidden justify-between items-center px-4 py-3 bg-primary w-full max-w-full overflow-hidden sticky top-0 left-0 z-50">
  <Link to="/">
    <h1 className="text-white flex items-center gap-2 font-bold text-4xl font-display cursor-pointer">
      <BiSolidSkipNextCircle /> Next
    </h1>
  </Link>
  <ResponsiveHamburgerMenu />
</div>


  );
};

export default ResponsiveNavbar;
