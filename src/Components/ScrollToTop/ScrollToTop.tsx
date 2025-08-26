import { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show)
    return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth"})}
      className="fixed md:bottom-10 md:right-10 bottom-4 right-3 z-50 bg-secondary text-white rounded-full p-2 shadow-lg hover:bg-white hover:text-secondary transition-all delay-75 cursor-pointer animate-pulse md:p-5"
    >
      <FaArrowUp className="text-2xl md:text-3xl"/>
    </button>
  );
};

export default ScrollToTop;