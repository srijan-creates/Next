import { NavLinks } from "../data/navigation";
import React from "react";
import { Link } from "react-router-dom";

interface HamburgerNavLinksProps {
  openInfoId: number | null;
  handleIcon2Click: (id: number) => void;
  getHoverContent: (id: number) => React.ReactNode;
  onLinkClick: () => void;
}

const HamburgerNavLinks: React.FC<HamburgerNavLinksProps> = ({ openInfoId, handleIcon2Click, getHoverContent, onLinkClick }) => {
  const handleLinkClick = () => {
    console.log('HamburgerNavLinks handleLinkClick called');
    onLinkClick();
  };

  return (
  <div>
    <ul className="flex flex-col gap-1 sm:gap-2">
      {NavLinks.map((data) => (
        <li
          key={data.id}
          className="text-sm sm:text-xs font-medium border-b border-gray-300 py-2 sm:py-2"
        >
          <div className="flex flex-col">
            {data.id === 1 ? (
              // Home item - simple Link without hover functionality
              <Link
                to={data.link}
                className="flex items-center justify-between pr-3"
                onClick={handleLinkClick}
              >
                {data.name}
              </Link>
            ) : data.icon2 ? (
              // Items with expandable content (Services, Pages, Blog)
              <>
                <div className="flex items-center justify-between pr-3">
                  <Link
                    to={data.link.toLowerCase()}
                    className="flex-1"
                    onClick={handleLinkClick}
                  >
                    {data.name}
                  </Link>
                  <span
                    className={`ml-2 cursor-pointer transition-transform duration-300 ${openInfoId === data.id ? 'rotate-[40deg]' : ''}`}
                    onClick={() => handleIcon2Click(data.id)}
                  >
                    <data.icon2 size={12} className="sm:w-[10px] sm:h-[10px]" />
                  </span>
                </div>
                {openInfoId === data.id && (
                  <div className="bg-gray-100 text-gray-800 rounded-md mt-2 p-3 text-xs sm:text-sm animate-ease-in-up">
                    {getHoverContent(data.id)}
                  </div>
                )}
              </>
            ) : (
              // Items without expandable content (About, Contact)
              <Link
                to={data.link.toLowerCase()}
                className="flex items-center justify-between pr-3"
                onClick={handleLinkClick}
              >
                {data.name}
              </Link>
            )}
          </div>
        </li>
      )      )}
    </ul>
  </div>
  );
};

export default HamburgerNavLinks; 