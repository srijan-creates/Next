import { Link } from "react-router-dom"
import { studyImg1, studyImg2 } from "../../constants/images"

const FooterNews = () => {
  return (
    <div className="flex flex-col gap-8">
            <span className="text-2xl font-medium">Recent News</span>
            <div className="flex gap-4 items-center">
              <div className="w-20 h-20 overflow-hidden rounded-full">
                <img
                  src={studyImg2}
                  alt=""
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="flex flex-col gap-2 w-40">
                <span className="text-secondary">Nov 25, 2025</span>
                <Link to="/blog-details">
                <span className="font-semibold capitalize hover:text-secondary transition-all duration-300 cursor-pointer">
                  How achieve more your nine to five
                </span>
                </Link>
              </div>
            </div>
            <div className="flex gap-4 items-center">
              <div className="w-20 h-20 overflow-hidden rounded-full">
                <img
                  src={studyImg1}
                  alt=""
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="flex flex-col gap-2 w-40">
                <span className="text-secondary">Nov 29, 2025</span>
                <Link to="/blog-details">
                <span className="font-semibold capitalize hover:text-secondary transition-all duration-300 cursor-pointer">
                  Discover a better way of company.
                </span>
                </Link>
              </div>
            </div>
          </div>
  )
}

export default FooterNews