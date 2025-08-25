import { FaArrowRight } from "react-icons/fa";

interface HoveringAnimProps {
  hovering: boolean;
}

const HoveringAnim = ({ hovering }: HoveringAnimProps) => {
  return (
    <div className="flex items-center gap-2 mt-4 cursor-pointer select-none relative w-[130px]">
      <FaArrowRight
        className={`icon absolute left-0 top-1/2 -translate-y-1/2 transform transition-all duration-400 ease-in text-secondary ${
          hovering
            ? "rotate-0 left-[100px] text-secondary"
            : "-rotate-[40deg] left-0 text-black"
        }`}
      />
      <span
        className={`text-secondary transition-all duration-500 ease-in transform ${
          hovering
            ? "opacity-100 translate-x-0 font-medium"
            : "opacity-0 -translate-x-4 pointer-events-none"
        }`}
      >
        Read More
      </span>
    </div>
  );
};

export default HoveringAnim;
