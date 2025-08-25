import { useState } from "react";
import { NavLinks } from "../../constants/Navlinks";
import HamburgerMenu from "./HamburgerMenu";
import { HoverHome, HoverServices, HoverPages, HoverBlog } from "./hover";
import { Link } from "react-router-dom";
import { BiSolidSkipNextCircle } from "react-icons/bi";

const Navbar = () => {
  const [hoveringHome, setHoveringHome] = useState(false);
  const [hoveringServices, setHoveringServices] = useState(false);
  const [hoveringPages, setHoveringPages] = useState(false);
  const [hoveringBlog, setHoveringBlog] = useState(false);

  return (
    <div
className={`lg:sticky top-0 left-0 z-50 hidden lg:block transition-all duration-300 text-white bg-primary`}
    >
      <nav className="py-6 px-4 transition-all duration-300">
        <div className="-mx-10">
          <div className="max-w-screen-2xl mx-auto flex items-center justify-evenly ">
          <Link to="/">
            <div
              className={`flex gap-2 items-center text-2xl md:text-3xl lg:text-4xl font-semibold transition-all duration-300`}
            >
              <BiSolidSkipNextCircle />
              <span>Next</span>
            </div>
          </Link>

          <ul
            className={`hidden lg:flex lg:gap-8 xl:gap-12 transition-all duration-300 `}
          >
            {NavLinks.map((data) => {
              const isHome = data.name.toLowerCase() === "home";
              const isServices = data.name.toLowerCase() === "services";
              const isPages = data.name.toLowerCase() === "pages";
              const isBlog = data.name.toLowerCase() === "blog";

              return (
                <li
                  key={data.id}
                  className="relative font-semibold py-2 lg:py-3 xl:py-4"
                  onMouseEnter={() => {
                    if (isHome) setHoveringHome(true);
                    if (isServices) setHoveringServices(true);
                    if (isPages) setHoveringPages(true);
                    if (isBlog) setHoveringBlog(true);
                  }}
                  onMouseLeave={() => {
                    if (isHome) setHoveringHome(false);
                    if (isServices) setHoveringServices(false);
                    if (isPages) setHoveringPages(false);
                    if (isBlog) setHoveringBlog(false);
                  }}
                >
                  <a
                    href={data.link}
                    className="flex items-center gap-1 lg:gap-2 hover:text-secondary transition-all text-sm lg:text-base xl:text-lg whitespace-nowrap"
                  >
                    {data.name}
                    {data.icon && (
                      <span className="shrink-0">
                        <data.icon size={20} />
                      </span>
                    )}
                  </a>

                  {isHome && hoveringHome && (
                    <div className="absolute top-full left-0 z-50">
                      <HoverHome />
                    </div>
                  )}
                  {isServices && hoveringServices && (
                    <div className="absolute top-full left-0 z-50">
                      <HoverServices />
                    </div>
                  )}
                  {isPages && hoveringPages && (
                    <div className="absolute top-full left-0 z-50">
                      <HoverPages />
                    </div>
                  )}
                  {isBlog && hoveringBlog && (
                    <div className="absolute top-full left-0 z-50">
                      <HoverBlog />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <HamburgerMenu/>


        </div>
        </div>
        
      </nav>
    </div>
  );
};

export default Navbar;
