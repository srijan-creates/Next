import { MenuLists } from "../data/MenuLists";

const HamburgerContactInfo = () => (
  <div className="flex flex-col gap-3 sm:gap-4">
    <h2 className="font-semibold text-base sm:text-sm">Contact Info</h2>
    <ul className="flex flex-col gap-3 sm:gap-4">
      {MenuLists.map((data) => (
        <li key={data.id} className="flex items-center gap-3 text-sm sm:text-xs">
          {data.icon && <data.icon size={14} className="sm:w-3 sm:h-3" />}
          <a 
            href={data.action}
            target={data.type === "email" ? "_blank" : "_blank"}
            rel={data.type === "email" ? "noopener noreferrer" : ""}
            className="font-medium hover:text-secondary transition-colors duration-200 cursor-pointer"
            title={`Click to ${data.type === "address" ? "open in maps" : data.type === "email" ? "send email" : "make call"}`}
          >
            {data.name}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default HamburgerContactInfo; 