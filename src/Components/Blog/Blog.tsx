import { FaArrowRight } from "react-icons/fa";
import { MdNotificationsActive } from "react-icons/md";
import { blogPosts } from "../../constants/BlogPosts";
import { Link } from "react-router-dom";

const Blog = () => {
  return (
    <span id="blog">
      <div className="bg-secondary/10">
        <div className="max-w-7xl mx-auto">
        <div className="px-4 py-10 md:px-10">
        <div className="max-w-screen-xl mx-auto">
          <div className="flex flex-col gap-6 items-center text-center">
            <div className="flex bg-white rounded-lg max-w-fit px-4">
              <div className="flex gap-2 items-center text-xl md:text-2xl font-semibold text-secondary rounded-lg p-2 animate-ease-in-up delay-300">
                <MdNotificationsActive className="text-yellow-400 animate-bounce" />
                News & Blog
              </div>
            </div>
            <div>
              <span className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                Explore Our Latest News & Blog
              </span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-2xl flex flex-col gap-6 p-6 md:p-8 drop-shadow-lg mx-auto"
              >
                <span className="text-accent text-sm md:text-base">{post.date}</span>
                <Link to="/blog-details">
                <span className="text-xl md:text-2xl font-medium hover:text-secondary cursor-pointer line-clamp-2">
                  {post.title}
                </span>
                </Link>
                <Link to="/blog-details">
                <span className="flex items-center gap-2 text-accent hover:text-secondary cursor-pointer">
                  Read More <FaArrowRight />
                </span>
                </Link>
                <div className="flex justify-center">
                  <div className="w-full h-48 sm:h-56 md:h-60 lg:h-72 overflow-hidden rounded-lg">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
      </div>
    </span>
  );
};

export default Blog;
