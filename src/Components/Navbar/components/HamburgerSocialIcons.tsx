import { FaFacebook, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";

const HamburgerSocialIcons = () => (
  <div className="flex gap-4 sm:gap-6 justify-around">
    <a href="http://facebook.com" target="_blank">
      <FaFacebook
        size={18}
        className="cursor-pointer hover:text-secondary sm:w-4 sm:h-4"
      />
    </a>
    <a href="https://twitter.com" target="_blank">
      <FaTwitter
        size={18}
        className="cursor-pointer hover:text-secondary sm:w-4 sm:h-4"
      />
    </a>
    <a href="https://youtube.com" target="_blank">
      <FaYoutube
        size={18}
        className="cursor-pointer hover:text-secondary sm:w-4 sm:h-4"
      />
    </a>
    <a href="https://linkedin.com" target="_blank">
      <FaLinkedinIn
        size={18}
        className="cursor-pointer hover:text-secondary sm:w-4 sm:h-4"
      />
    </a>{" "}
  </div>
);

export default HamburgerSocialIcons;
