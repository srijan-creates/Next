import { FaSearchengin } from "react-icons/fa";
import { GrInternetExplorer } from "react-icons/gr";
import { RiSeoFill } from "react-icons/ri";
import { MdContentPaste, MdMarkEmailUnread, MdOutlineManageAccounts } from "react-icons/md";

export interface ServiceItem {
  id: number;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: 1,
    icon: FaSearchengin,
    title: "Keyboard Research",
    description: "Sed ut perspiciatis unde omnis iste natus error voluptatem accusantium"
  },
  {
    id: 2,
    icon: MdOutlineManageAccounts,
    title: "Social Media Marketing",
    description: "Sed ut perspiciatis unde omnis iste natus error voluptatem accusantium"
  },
  {
    id: 3,
    icon: MdMarkEmailUnread,
    title: "Email Marketing",
    description: "Sed ut perspiciatis unde omnis iste natus error voluptatem accusantium"
  },
  {
    id: 4,
    icon: MdContentPaste,
    title: "Content Writing",
    description: "Sed ut perspiciatis unde omnis iste natus error voluptatem accusantium"
  },
  {
    id: 5,
    icon: GrInternetExplorer,
    title: "Website Development",
    description: "Sed ut perspiciatis unde omnis iste natus error voluptatem accusantium"
  },
  {
    id: 6,
    icon: RiSeoFill,
    title: "SEO Optimization",
    description: "Sed ut perspiciatis unde omnis iste natus error voluptatem accusantium"
  }
]; 