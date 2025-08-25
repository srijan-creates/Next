import  { useEffect, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import HoverBlog from '../hover/HoverBlog';
import HoverPages from '../hover/HoverPages';
import HoverServices from '../hover/HoverServices';
import HamburgerMenuHeader from './HamburgerMenuHeader';
import { IoIosCloseCircle } from "react-icons/io";
import HamburgerNavLinks from "./HamburgerNavLinks";
import HamburgerContactInfo from "./HamburgerContactInfo";
import HamburgerSocialIcons from "./HamburgerSocialIcons";
import { Link, useLocation, useNavigate } from "react-router-dom";

const ResponsiveHamburgerMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openInfoId, setOpenInfoId] = useState<number | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    setIsOpen(false);
    setOpenInfoId(null);
  }, [location.pathname]);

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

  const handleIcon2Click = (id: number) => {
    setOpenInfoId((prev) => (prev === id ? null : id));
  };

  const handleLinkClick = () => {
    console.log('handleLinkClick called - closing menu');
    setIsOpen(false);
    setOpenInfoId(null);
  };

  const handleContactClick = () => {
    console.log('Contact link clicked - navigating to /contact');
    setIsOpen(false);
    setOpenInfoId(null);
    navigate('/contact');
  };

  const handleOverlayClick = () => {
    console.log('Overlay clicked - closing menu');
    setIsOpen(false);
    setOpenInfoId(null);
  };

  const getHoverContent = (id: number) => {
    switch (id) {
      case 3:
        return <HoverServices />;
      case 4:
        return <HoverPages />;
      case 5:
        return <HoverBlog />;
      default:
        return null;
    }
  };

  return (
    <div className="z-50">
      <button className="block" onClick={toggleMenu}>
        {isOpen ? (
          <IoIosCloseCircle
            size={24}
            className="closeCircle text-blue opacity-100 cursor-pointer hidden sm:w-7 sm:h-7"
          />
        ) : (
          <GiHamburgerMenu size={24} className="text-white cursor-pointer sm:w-7 sm:h-7" />
        )}
      </button>

      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
          onClick={handleOverlayClick}
        />
      )}

      <div
        className={`menu fixed right-0 top-16 sm:top-20 bg-white w-[85%] sm:w-[34%] max-h-[calc(100vh-4rem)] sm:max-h-full overflow-y-auto flex flex-col gap-4 sm:gap-8 justify-between px-4 sm:px-6 pt-4 sm:pt-6 pb-20 sm:pb-28 transition-transform duration-500 ease-in-out transform z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full opacity-0"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <HamburgerMenuHeader onClose={() => setIsOpen(false)} />
        <HamburgerNavLinks openInfoId={openInfoId} handleIcon2Click={handleIcon2Click} getHoverContent={getHoverContent} onLinkClick={handleLinkClick} />
        <HamburgerContactInfo />
                <div className="flex items-center justify-center">
         <button 
           onClick={handleContactClick}
           className="btn relative text-sm sm:text-base px-4 py-2 sm:px-6 sm:py-3 inline-block text-center"
         >
           Contact Us
         </button>
        </div>
        <HamburgerSocialIcons />
      </div>
    </div>
  );
};

export default ResponsiveHamburgerMenu;