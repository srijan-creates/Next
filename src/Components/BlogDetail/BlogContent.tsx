import { FaArrowRight, FaCalendar, FaComment } from "react-icons/fa";
import { blogPosts } from "../../constants/BlogData";

const BlogContent = () => {
  return (
    <div className="px-4 sm:px-8 my-20 mx-10">
      <div className="max-w-screen-xl mx-auto">
        {blogPosts.map((post, index) => (
          <div
            key={post.id}
            className="mb-16 lg:mb-24 xl:mb-32 animate-ease-in-up"
          >
            <div
              className={`flex flex-col lg:flex-row ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              } gap-10 items-stretch`}
            >
              <div className="flex-1 flex flex-col justify-between space-y-6 animate-ease-in-up">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-snug">
                  {post.title}
                </h2>
                <p className="text-accent text-base md:text-lg lg:text-xl leading-relaxed line-clamp-8">
                  {post.content}
                </p>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-sm md:text-base text-accent">
                  <div className="flex items-center gap-2">
                    <FaComment className="text-secondary" />
                    <span>{post.comments} Comments</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCalendar className="text-secondary" />
                    <span>{post.date}</span>
                  </div>
                </div>
              </div>

              <div className="flex-1">
                <div className="w-full h-full max-h-[450px] xl:max-h-[500px] 2xl:max-h-[550px] hover:scale-105 transition-all duration-200 hover:shadow-2xl">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover object-center rounded-xl shadow-md"
                  />
                </div>
              </div>
            </div>

            <div className="text-center mt-20">
              <button className="btn2 inline-flex items-center gap-2 text-sm sm:text-base">
                Read More <FaArrowRight size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogContent;
