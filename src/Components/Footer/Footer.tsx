import { BiSolidSkipNextCircle } from "react-icons/bi";
import { MenuLists } from "../Navbar/data/MenuLists";
import { socialLinks, quickLinks } from "../../constants/FooterData";
import FooterCTA from "./FooterCTA";
import FooterBottom from "./FooterBottom";
import FooterNews from "./FooterNews";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <span id="">
      <div className="bg-primary text-white p-6 md:p-12 lg:p-20">
        <div className="flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-16 max-w-6xl mx-auto">
          <div className="flex-shrink-0">
            <Link to="/home">
            <h1 className="text-white flex items-center gap-2 font-bold text-3xl md:text-4xl lg:text-5xl font-display cursor-pointer">
              <BiSolidSkipNextCircle /> Next
            </h1>
            </Link>
          </div>
          <FooterCTA />
        </div>

        <div className="my-12 md:my-20 max-w-6xl mx-auto">
          <span className="border border-accent/20 block"></span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 max-w-6xl mx-auto items-start">
          <div className="flex flex-col gap-8">
            <span className="text-2xl font-medium">About Us</span>
            <span className="text-accent">
              Sed perspiciatis unde omnis natus doloremque laudantium totae
            </span>
            <div className="flex gap-8">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  aria-label={link.name}
                  className="hover:text-secondary transition-all duration-200 cursor-pointer"
                  target="_blank"
                >
                  <link.icon size={28} />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <span className="text-2xl font-medium">Quick Links</span>
            <div className="text-accent flex flex-col gap-4">
              {quickLinks.map(({ name, link }) => (
  <a key={name} href={link} className="cursor-pointer hover:text-secondary">
    {name}
  </a>
))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <span className="font-medium text-2xl">Get in Touch</span>
            <ul className="list-none flex flex-col gap-6">
              {MenuLists.map((data) => (
                <li key={data.id} className="flex gap-4 items-center">
                  {data.icon && (
                    <span className="text-secondary">
                      <data.icon size={20} />
                    </span>
                  )}
                  <a 
                    href={data.action}
                    target={data.type === "email" ? "_blank" : "_self"}
                    rel={data.type === "email" ? "noopener noreferrer" : ""}
                    className="text-accent hover:text-secondary transition-colors duration-200 cursor-pointer"
                    title={`Click to ${data.type === "address" ? "open in maps" : data.type === "email" ? "send email" : "make call"}`}
                  >
                    {data.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <FooterNews />
        </div>

        <FooterBottom />
      </div>
    </span>
  );
};

export default Footer;
