import  { useEffect, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import HoverBlog from './hover/HoverBlog';
import HoverPages from './hover/HoverPages';
import HoverServices from './hover/HoverServices';
import HamburgerMenuHeader from './components/HamburgerMenuHeader';
import { IoIosCloseCircle } from "react-icons/io";
import HamburgerNavLinks from "./components/HamburgerNavLinks";
import HamburgerContactInfo from "./components/HamburgerContactInfo";
import HamburgerSocialIcons from "./components/HamburgerSocialIcons";

const ResponsiveHamburgerMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openInfoId, setOpenInfoId] = useState<number | null>(null);

  const toggleMenu = () => setIsOpen(!isOpen);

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
    setIsOpen(false);
    setOpenInfoId(null);
  };

  const getHoverContent = (id: number) => {
    switch (id) {
      case 1:
        return null;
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

      <div
        className={`menu fixed right-0 top-16 sm:top-20 bg-white w-[85%] sm:w-[34%] max-h-[calc(100vh-4rem)] sm:max-h-full overflow-y-hidden flex flex-col gap-4 sm:gap-8 justify-between px-4 sm:px-6 pt-4 sm:pt-6 pb-20 sm:pb-28 transition-transform duration-500 ease-in-out transform z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full opacity-0"
        }`}
      >
        <HamburgerMenuHeader onClose={() => setIsOpen(false)} />
        <HamburgerNavLinks openInfoId={openInfoId} handleIcon2Click={handleIcon2Click} getHoverContent={getHoverContent} onLinkClick={handleLinkClick} />
        <HamburgerContactInfo />
        <div className="flex items-center justify-center">
          <button className="btn relative text-sm sm:text-base px-4 py-2 sm:px-6 sm:py-3" onClick={handleLinkClick}>Contact Us</button>
        </div>
        <HamburgerSocialIcons />
      </div>
    </div>
  );
};

export default ResponsiveHamburgerMenu;