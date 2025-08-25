import  { useEffect, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { BiSolidSkipNextCircle } from "react-icons/bi";
import { FaFacebook, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";
import { MenuLists } from "../data/MenuLists";
import { IoIosCloseCircle } from "react-icons/io";

const HamburgerMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
                                                                                                          
  useEffect(() => {
    const body = document.body;

      if (isOpen) {
      const scrollY = window.scrollY;
      body.style.position = 'fixed';
      body.style.top = `-${scrollY}px`;
      body.style.width = '100%';
      body.style.overflow = 'hidden';
      } else {
        const scrollY = body.style.top;
      body.style.position = '';
      body.style.top = '';
      body.style.width = '';
      body.style.overflow = '';
        if (scrollY) {
        window.scrollTo(0, parseInt(scrollY.replace('-', '')));
        }
      }

    return () => {
      body.style.position = '';
      body.style.top = '';
      body.style.width = '';
      body.style.overflow = '';
    };
  }, [isOpen]);
  
  return (
    <div className="z-50">
      <button className="block" onClick={toggleMenu}>
        {isOpen ? (
          <IoIosCloseCircle 
            size={28} 
            className="closeCircle text-blue transition-opacity duration-300 ease-in-out" 
            style={{ opacity: isOpen ? 1 : 1 }}
          />
        ) : (
          <GiHamburgerMenu 
            size={28} 
            className="text-white cursor-pointer transition-opacity duration-300 ease-in-out" 
            style={{ opacity: isOpen ? 1 : 1 }}
          />
        )}
      </button>

      {isOpen && (
        <div 
          className="fixed inset-0 bg-black z-40 transition-opacity duration-300 ease-in-out"
          style={{ opacity: 0.8 }}
          onClick={() => setIsOpen(false)}
        />
      )}

      <div
        className={`menu fixed right-0 bottom-0 bg-white w-[30%] flex flex-col gap-12 px-8 pt-8 pb-28 transition-all duration-500 ease-in-out transform z-50 ${
          isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <div className="heading z-50 flex items-center cursor-pointer text-black font-bold text-4xl font-display">
          <div className="flex items-center gap-2">
            <BiSolidSkipNextCircle />
            <h1 className="text-4xl">Next</h1>
          </div>
          <IoIosCloseCircle
            size={38}
            className="text-blue ml-4 cursor-pointer transition-all duration-300 ease-in-out"
            style={{
              position: "fixed",
              top: "5%",
              right: "12%",
              zIndex: "50",
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? 'scale(1)' : 'scale(0.8)',
            }}
            onClick={() => setIsOpen(false)}
          />
        </div>
        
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
                    target={data.type === "email" ? "_blank" : "_self"}
                    rel={data.type === "email" ? "noopener noreferrer" : ""}
                    className="font-semibold hover:text-secondary transition-colors duration-200 cursor-pointer"
                    title={`Click to ${data.type === "address" ? "open in maps" : data.type === "email" ? "send email" : "make call"}`}
                  >
                    {data.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center justify-center">
            <button className="btn relative">Contact Us</button>
          </div>
        </div>

        <div className="flex gap-8">
          <FaFacebook size={20} className="cursor-pointer hover:text-secondary transition-all duration-200" />
          <FaTwitter size={20} className="cursor-pointer hover:text-secondary transition-all duration-200"/>
          <FaYoutube size={20} className="cursor-pointer hover:text-secondary transition-all duration-200"/>
          <FaLinkedinIn size={20} className="cursor-pointer hover:text-secondary transition-all duration-200"/>
        </div>
      </div>
    </div>
  );
};

export default HamburgerMenu;

