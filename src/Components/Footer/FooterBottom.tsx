import { bottomLinks } from "../../constants/FooterData"

const FooterBottom = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center px-8 py-4 text-accent mt-10 gap-4 md:gap-0 max-w-6xl mx-auto">
          <div className="flex gap-8 justify-center md:justify-start w-full md:w-auto">
            {bottomLinks.map((text) => (
              <span
                key={text}
                className="hover:text-secondary transition-all duration-200 cursor-pointer"
              >
                {text}
              </span>
            ))}
          </div>
          <div className="mt-4 md:mt-5 text-center md:text-right w-full md:w-auto">
            &copy; {new Date().getFullYear()} All Rights Reserved
          </div>
        </div>
  )
}

export default FooterBottom