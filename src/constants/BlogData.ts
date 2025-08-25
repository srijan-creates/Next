import { blogIm1, ServicesImg2, ServicesImg3 } from "./images"

export interface BlogPost {
  id: number
  image: string
  title: string
  content: string
  comments: number
  date: string
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    image: blogIm1,
    title: "Achieving Fashion Elegant Design Runway Life",
    content: "There are many variations of passages of Lorem Ipsum available, but majority have suffered teration in some form, by injected humour, or randomised words which don't look even slight believable. If you are going to use a passage of Lorem Ipsum. Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi rem voluptate deserunt quae repellendus consectetur natus magni nisi pariatur distinctio itaque, cumque, atque veniam quis earum! Earum explicabo rerum officiis? Dicta harum numquam fuga tenetur praesentium nemo veniam soluta repellat, cum voluptatibus recusandae, magnam esse quidem culpa molestias incidunt corporis officia modi consequatur. Ut suscipit accusantium consequuntur rem iure impedit? Nam dicta iure repudiandae ab, cumque modi vel repellendus nulla exercitationem ducimus blanditiis nisi, officia praesentium doloribus doloremque animi omnis porro ipsa excepturi odio ad nesciunt quasi. Eos, quae explicabo. Sit quidem voluptatum soluta ex, tenetur sint perferendis voluptates inventore reprehenderit eum veritatis, molestias, similique cumque vero doloremque quisquam sequi dolores harum laborum esse nemo maiores quaerat! Corporis, sed voluptas? Ipsa enim, deserunt et ipsum saepe delectus illo magnam esse porro magni, soluta id modi itaque ad expedita est asperiores similique quis, libero perferendis aut. Aut sunt harum totam saepe.",
    comments: 35,
    date: "24th March 2025"
  },
  {
    id: 2,
    image: ServicesImg2,
    title: "Modern Web Design Trends and Best Practices",
    content: "There are many variations of passages of Lorem Ipsum available, but majority have suffered teration in some form, by injected humour, or randomised words which don't look even slight believable. If you are going to use a passage of Lorem Ipsum. Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi rem voluptate deserunt quae repellendus consectetur natus magni nisi pariatur distinctio itaque, cumque, atque veniam quis earum! Earum explicabo rerum officiis? Dicta harum numquam fuga tenetur praesentium nemo veniam soluta repellat, cum voluptatibus recusandae, magnam esse quidem culpa molestias incidunt corporis officia modi consequatur. Ut suscipit accusantium consequuntur rem iure impedit? Nam dicta iure repudiandae ab, cumque modi vel repellendus nulla exercitationem ducimus blanditiis nisi, officia praesentium doloribus doloremque animi omnis porro ipsa excepturi odio ad nesciunt quasi. Eos, quae explicabo. Sit quidem voluptatum soluta ex, tenetur sint perferendis voluptates inventore reprehenderit eum veritatis, molestias, similique cumque vero doloremque quisquam sequi dolores harum laborum esse nemo maiores quaerat! Corporis, sed voluptas? Ipsa enim, deserunt et ipsum saepe delectus illo magnam esse porro magni, soluta id modi itaque ad expedita est asperiores similique quis, libero perferendis aut. Aut sunt harum totam saepe.",
    comments: 42,
    date: "22nd March 2025"
  },
  {
    id: 3,
    image: ServicesImg3,
    title: "Digital Marketing Strategies for 2025",
    content: "There are many variations of passages of Lorem Ipsum available, but majority have suffered teration in some form, by injected humour, or randomised words which don't look even slight believable. If you are going to use a passage of Lorem Ipsum. Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi rem voluptate deserunt quae repellendus consectetur natus magni nisi pariatur distinctio itaque, cumque, atque veniam quis earum! Earum explicabo rerum officiis? Dicta harum numquam fuga tenetur praesentium nemo veniam soluta repellat, cum voluptatibus recusandae, magnam esse quidem culpa molestias incidunt corporis officia modi consequatur. Ut suscipit accusantium consequuntur rem iure impedit? Nam dicta iure repudiandae ab, cumque modi vel repellendus nulla exercitationem ducimus blanditiis nisi, officia praesentium doloribus doloremque animi omnis porro ipsa excepturi odio ad nesciunt quasi. Eos, quae explicabo. Sit quidem voluptatum soluta ex, tenetur sint perferendis voluptates inventore reprehenderit eum veritatis, molestias, similique cumque vero doloremque quisquam sequi dolores harum laborum esse nemo maiores quaerat! Corporis, sed voluptas? Ipsa enim, deserunt et ipsum saepe delectus illo magnam esse porro magni, soluta id modi itaque ad expedita est asperiores similique quis, libero perferendis aut. Aut sunt harum totam saepe.",
    comments: 28,
    date: "20th March 2025"
  }
]
