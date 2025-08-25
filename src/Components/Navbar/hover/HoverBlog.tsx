import { Link } from "react-router-dom";

const HoverBlog = () => {
  return (
    <div className="bg-white w-60 grid grid-rows-2 divide-y divide-accent text-black shadow-2xl">
      <div className="flex items-center h-12 px-5 hover:bg-secondary hover:text-white cursor-pointer transition">
       <Link to="/#blog" className="w-full h-full flex items-center">
        <p>Blog</p>
       </Link>
      </div>
      <div className="flex items-center h-12 px-5 hover:bg-secondary hover:text-white cursor-pointer transition">
        <Link to="/blog-details" className="w-full h-full flex items-center">
        <p>Blog Details</p>
        </Link>
      </div>
    </div>
  );
};

export default HoverBlog;
