import { useState } from "react";
import { MdNotificationsActive } from "react-icons/md";

const ContactBody = () => {
  const [phone, setPhone] = useState("");

  const handlePhoneChange = (events:React.ChangeEvent<HTMLInputElement>) => {
    let value = events.target.value;
    if (value.startsWith("+")) {
      value = "+" + value.slice(1).replace(/\D/g, "");
    } else {
      value = value.replace(/\D/g, "");
    }
    setPhone(value);
  };

  return (
    <div className="bg-secondary/20 py-10 ">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-20">
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-6xl gap-12 md:gap-30 md:mx-30 mx-7">
          <div className="flex flex-col gap-8">
            <div className="max-w-fit inline-flex items-center gap-2 bg-white rounded-lg py-2 px-4 animate-ease-in-up delay-300 font-semibold text-secondary text-2xl">
              <MdNotificationsActive className="text-yellow-400 animate-bounce" />
              Contact Us
            </div>
            <span className="text-2xl font-semibold leading-tight md:text-5xl animate-ease-in-up delay-300">
              Don’t Hesitate to Contact Our Team Member
            </span>
            <span className="text-accent">
              Sed ut perspiciatis unde omnis iste natus error voluptatem
              accusantium doloremque laudantium, totam rem aperiam
            </span>
            <div className="flex flex-col gap-6 text-xl md:text-2xl">
              <a
                href="mailto:info@example.com"
                className="underline hover:text-secondary cursor-pointer"
              >
                info@example.com
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=55+Main+Street,+2nd+block,+Malborne,+Australia"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-secondary cursor-pointer text-accent"
              >
                55 Main Street, 2nd block, Melbourne, Australia
              </a>

              <a
                href="tel:+00012345688"
                className="underline hover:text-secondary cursor-pointer"
              >
                +000 (123) 456 88
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-8 animate-ease-in-up delay-200">
            <span className="text-xl font-semibold">Send us Message</span>
            <div className="flex flex-col gap-8">
              <input
                type="text"
                placeholder="Full Name"
                className="p-5 border border-accent/20 rounded-lg w-full focus:outline-none focus:ring-1 focus:ring-secondary transition"
              />

              <input
                type="tel"
                value={phone}
                onChange={handlePhoneChange}
                placeholder="Phone"
                inputMode="numeric"
                className="p-5 border border-accent/20 rounded-lg w-full focus:outline-none focus:ring-1 focus:ring-secondary transition"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="p-5 border border-accent/20 rounded-lg w-full focus:outline-none focus:ring-1 focus:ring-secondary transition"
              />

              <textarea
                className="p-5 border border-accent/20 rounded-lg w-full focus:outline-none focus:ring-1 focus:ring-secondary transition"
                rows={4}
                placeholder="Comments"
              ></textarea>
            </div>
            <div>
              <button className="btn2">Send a Message</button>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default ContactBody;
