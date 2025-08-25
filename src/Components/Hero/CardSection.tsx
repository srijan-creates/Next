import { cardsData } from "../../constants/cardsData";
import { useState } from "react";
import HoveringAnim from "./HoveringAnim";

const CardSection = () => {
  const [hoveredCardId, setHoveredCardId] = useState<number | null>(null);

  return (
    <div className="bg-primary px-4 py-10 sm:px-8 md:px-16 lg:px-40">
      <h2 className="mb-12 text-white text-3xl sm:text-4xl font-semibold text-center leading-snug">
        Preparing For Your Business Success With IT Solution
      </h2>

      <div className="max-w-7xl mx-auto">
        <div className="grid gap-8 grid-cols-[repeat(auto-fit,_minmax(220px,_1fr))] place-items-center">


        {cardsData.map(({ id, number, title1, image }) => (
          <div
            key={id}
            className={ `bg-white p-5 rounded-xl flex flex-col sm:flex-row gap-6 max-w-[400px] sm:max-w-[350px] shadow-md hover:shadow-lg group hover:scale-[1.02] transition-transform duration-200 ${
              hoveredCardId === id ? "animate-shake" : ""
            }`}
            onMouseEnter={() => setHoveredCardId(id)}
            onMouseLeave={() => setHoveredCardId(null)}
            onTouchStart={() => setHoveredCardId(id)}
            onTouchEnd={() => setHoveredCardId(null)}
          >
            <div className="flex flex-col justify-center gap-2 max-w-full sm:max-w-[160px]">
              <span className="text-accent text-sm font-semibold">{number}</span>
              <span className="text-base font-bold text-gray-800">{title1}</span>
              <HoveringAnim hovering={hoveredCardId === id} />
            </div>

            <div className="overflow-hidden rounded-lg transition-transform duration-150 group-hover:scale-105">
              <img
                src={image}
                alt={title1}
                className="w-full h-auto max-h-[120px] object-contain"
              />
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
};

export default CardSection;
