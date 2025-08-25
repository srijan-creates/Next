import { FaPlus } from "react-icons/fa";
import { RiArrowDropDownLine } from "react-icons/ri";

export const NavLinks = [
    {
        id: 1,
        name: 'Home',
        icon: RiArrowDropDownLine,
        icon2: FaPlus,
        link: '/'
    },
    {
        id: 2,
        name: 'About',
        link: '/#about'   
    },
    {
        id: 3,
        name: 'Services',
        icon: RiArrowDropDownLine,
        link: '/#services',
    },
    {
        id: 4,
        name: 'Pages',
        icon: RiArrowDropDownLine,
        icon2: FaPlus,
        link: '/#pricing',
    },
    {
        id: 5,
        name: 'Blog',
        icon: RiArrowDropDownLine,
        icon2: FaPlus,
        link: '/#news'
    },
    {
        id: 6,
        name: 'Contact',
        link: '/contact'
    }
]
