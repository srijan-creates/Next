import {
  GrServices,
  GrPersonalComputer,
} from "react-icons/gr";
import { MdOutlineDisplaySettings } from "react-icons/md";
import { GiLightBulb } from "react-icons/gi";
import { blogIm1, studyImg1, studyImg2, card3 } from "./images";

export const serviceList = [
  {
    icon: GrServices,
    title: "Data Center And Cloud Services",
    img: blogIm1,
    isPrimary: false,
  },
  {
    icon: GrPersonalComputer,
    title: "Web Development Software Renew",
    img: studyImg2,
    isPrimary: true,
  },
  {
    icon: MdOutlineDisplaySettings ,
    title: "IT Management Machine Learning",
    img: studyImg1,
    isPrimary: false,
  },
  {
    icon: GiLightBulb,
    title: "Digital Product UI/UX Design",
    img: card3,
    isPrimary: false,
  },
];