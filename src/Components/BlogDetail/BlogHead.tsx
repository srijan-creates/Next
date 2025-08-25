import { IoIosArrowForward } from 'react-icons/io'
import { Link } from 'react-router-dom'

const BlogHead = () => {
  return (
   <div className="bg-gradient-to-r from-primary to-secondary px-4 sm:px-6 md:px-8 lg:px-16 xl:px-32 py-6 md:py-12 lg:py-30 border-b border-accent/20">
                <div className="flex flex-col items-center gap-3 text-white md:gap-5">
                  <span className="text-3xl md:text-5xl lg:text-6xl font-semibold text-center animate-ease-in-up">
                    Blog Standard
                  </span>
                  <div className="flex justify-center items-center text-sm md:text-lg lg:text-2xl gap-2 animate-ease-in-up">
                    <Link to="/">
                    <span className='hover:text-secondary'>Home</span>
                    </Link>
                    <IoIosArrowForward className="text-secondary" />
                    <Link to="/blog-details"><span className='hover:text-secondary'>Blog Details</span></Link>
                  </div>
                </div>
              </div>
  )
}

export default BlogHead