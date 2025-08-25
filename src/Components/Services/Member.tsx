import { MdNotificationsActive } from "react-icons/md";
import { aboutImg, head1, head2, head3, head4 } from "../../constants/images";
import { FaPlus } from "react-icons/fa";

const Member = () => {
  return (
    <span id="member">
      <div className="bg-secondary/20 py-6 sm:py-8 lg:py-10 px-2 sm:px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-15">
            <div className="col-span-1 sm:col-span-2 md:col-span-3 lg:col-span-2 flex flex-col items-center md:items-start justify-center gap-4 sm:gap-8 p-2 sm:p-0">
              <div className="flex items-center gap-2 max-w-60 bg-white rounded-lg py-2 px-4 font-semibold text-secondary text-lg sm:text-2xl">
                <MdNotificationsActive className="animate-bounce text-yellow-400 text-xl sm:text-2xl" />
                <span className="text-secondary">Team Member</span>
              </div>
              <div className="flex flex-col gap-2 sm:gap-6 text-center md:text-left">
                <h3 className="font-medium text-xl sm:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl leading-tight">
                  Meet Our Professional Team Members
                </h3>
                <span className="text-accent text-xs sm:text-base">
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                  accusantium doloremque laudantium, totam rem.
                </span>
              </div>
            </div>
            {[
              { img: head4, name: "Robert E. Whitmore", role: "Product Designer" },
              { img: head1, name: "Johnny M. Smith", role: "IT Consultant" },
              { img: head2, name: "Angelo H. Tomlin", role: "Senior Manager" },
              { img: head3, name: "Robert E. Whitmore", role: "Web Designer" },
              { img: aboutImg, name: "Manuel G. Wilmer", role: "CEO & Founder" }
            ].map((member, i) => (
              <div key={i} className="flex flex-col items-center gap-2 w-full max-w-[240px] sm:max-w-[280px] mx-auto">
                <div className="w-full aspect-square rounded-xl sm:rounded-2xl overflow-hidden">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="flex justify-between items-center w-full mt-3 sm:mt-4 gap-2">
                  <div className="flex flex-col">
                    <span className="text-base sm:text-lg font-medium">{member.name}</span>
                    <span className="text-accent text-xs sm:text-base">{member.role}</span>
                  </div>
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary cursor-pointer">
                    <FaPlus className="text-sm sm:text-base" />
                  </div>
                </div>
              </div>
              
            ))}
            <div className="my-auto">
  <button className="btn2">View More Members</button>
</div>
          </div>
        </div>
      </div>
    </span>
  );
};

export default Member;
