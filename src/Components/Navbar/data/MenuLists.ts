import { CiMail } from "react-icons/ci";
import { FaMapMarkerAlt } from "react-icons/fa";
import { IoIosCall } from "react-icons/io";

export const MenuLists = [
    {
        id: 1,
        icon: FaMapMarkerAlt,
        name: "Main Street, Melbourne, Australia",
        type: "address",
        action: "https://maps.google.com/?q=Main+Street,+Melbourne,+Australia"
    },
    {
        id: 2,
        icon: CiMail,
        name: "info@example.com",
        type: "email",
        action: "mailto:info@example.com"
    },
    {
        id: 3,
        icon: IoIosCall,
        name: "+11002345909",
        type: "phone",
        action: "tel:+11002345909"
    }
]