import { useEffect, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { BiSolidSkipNextCircle } from "react-icons/bi";
import { FaFacebook, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";
import { MenuLists } from "../Navbar/MenuLists";
import { IoIosCloseCircle } from "react-icons/io";
import { Link } from "react-router-dom";

const HamburgerMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? "scrollY" : "";
  }, [isOpen]);

  return (
    <div className="z-49 relative">
      <button className="block" onClick={toggleMenu} aria-label="Toggle menu">
        {isOpen ? (
          <IoIosCloseCircle
            size={28}
            className="closeCircle text-white z-50 transition-all duration-300 ease-in-out cursor-pointer scale-125"
            style={{ opacity: 1 }}
          />
        ) : (
          <GiHamburgerMenu
            size={28}
            className="text-white cursor-pointer transition-opacity duration-300 ease-in-out"
            style={{ opacity: 1 }}
          />
        )}
      </button>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-40"
          aria-hidden="true"
        />
      )}

      <div
        className={`bg-white text-black menu fixed top-27 right-0 max-h-fit max-w-[30%] flex flex-col gap-12 px-8 pt-8 pb-28 transition-all duration-500 ease-in-out transform z-50 shadow-[rgba(0,0,0,0.8)_-8px_0px_16px_0px] ${
          isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="heading z-50 flex items-center cursor-pointer text-black font-bold text-4xl font-display">
          <Link to="/home" onClick={handleLinkClick}>
            <div className="flex items-center gap-2">
              <BiSolidSkipNextCircle />
              <h1 className="text-4xl">Next</h1>
            </div>
          </Link>
        </div>

        <div className="flex flex-col gap-12">
          <p className="text-accent">
            Nullam dignissim, ante scelerisque the is euismod fermentum odio sem
            semper the is erat, a feugiat leo urna eget eros. Duis Aenean a
            imperdiet risus.
          </p>

          <div className="flex flex-col gap-8">
            <h2 className="font-semibold text-2xl">Contact Info</h2>
            <div>
              <ul className="list-none flex flex-col gap-6">
                {MenuLists.map((data) => (
                  <li key={data.id} className="flex gap-4 items-center">
                    {data.icon && <span>{<data.icon size={20} />}</span>}
                    <a
                      href={data.action}
                      target={data.type === "email" ? "" : "_blank"}
                      rel={data.type === "email" ? "noopener noreferrer" : "_blank"}
                      className="font-semibold hover:text-secondary transition-colors duration-200 cursor-pointer"
                      title={`Click to ${
                        data.type === "address"
                          ? "open in maps"
                          : data.type === "email"
                          ? "send email"
                          : "make call"
                      }`}
                      onClick={handleLinkClick}
                    >
                      {data.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-center">
              <Link to="/contact" onClick={handleLinkClick}>
              <button className="btn relative">Contact Us</button>
              
              </Link>
            </div>
          </div>

          <div className="flex gap-8">
            <a href="http://facebook.com" target="_blank" onClick={handleLinkClick}>
              <FaFacebook
              size={20}
              className="cursor-pointer hover:text-secondary transition-all duration-200"
            />
            </a>
            <a href="https://twitter.com" target="_blank" onClick={handleLinkClick}>
              <FaTwitter
              size={20}
              className="cursor-pointer hover:text-secondary transition-all duration-200"
            />
            </a>
            <a href="https://youtube.com" target="_blank" onClick={handleLinkClick}>

              <FaYoutube
              size={20}
              className="cursor-pointer hover:text-secondary transition-all duration-200"
            />
            </a>
            <a href="https://linkedin.com" target="_blank" onClick={handleLinkClick}>
              <FaLinkedinIn
              size={20}
              className="cursor-pointer hover:text-secondary transition-all duration-200"
            />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HamburgerMenu;
