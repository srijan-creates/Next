import { ServicesImg1, ServicesImg2, ServicesImg3 } from "./images";

export interface BlogPost {
  id: number;
  date: string;
  title: string;
  description: string;
  image: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    date: "November 25, 2025",
    title: "Revealing Images With Animations Gradients, Blend Modes Cool",
    description: "Explore how modern CSS effects can create stunning visual experiences.",
    image: ServicesImg1,
  },
  {
    id: 2,
    date: "November 25, 2025",
    title: "List of 5 ways Generating Real Time Audio Sentiment Analysis",
    description: "An exploration of using audio sentiment analysis in real-time applications.",
    image: ServicesImg2
  },
  {
    id: 3,
    date: "November 25, 2025",
    title: "Revealing Images With Animations Gradients, Blend Modes Cool",
    description: "Discover the power of gradients and blend modes in web design.",
    image: ServicesImg3
  },
];
