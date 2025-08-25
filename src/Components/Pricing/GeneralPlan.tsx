import { GoDotFill } from 'react-icons/go'

const GeneralPlan = () => {
  return (
    <div>
        <div className="bg-secondary/20 flex flex-col gap-4 p-8 sm:p-10 md:p-12 rounded-2xl">
                  <div className="flex flex-col gap-2 my-5">
                    <span className="font-medium text-2xl">Regular Plan</span>
                    <span className="text-accent">For Small Businesses</span>
                  </div>
                  <ul className="flex flex-col gap-4 text-xl">
                    <li className="flex items-center gap-2 font-medium">
                      <GoDotFill size={10} className="text-secondary" />
                      IT Consulting
                    </li>
                    <li className="flex items-center gap-2 font-medium">
                      <GoDotFill size={10} className="text-secondary" />
                      Digital Product Design
                    </li>
                    <li className="flex items-center gap-2 font-medium">
                      <GoDotFill size={10} className="text-secondary" />
                      Machine Learning
                    </li>
                    <li className="flex items-center gap-2 font-medium text-accent/30">
                      <GoDotFill size={10} className="text-secondary" />
                      Automation templates
                    </li>
                    <li className="flex items-center gap-2 font-medium text-accent/30">
                      <GoDotFill size={10} className="text-secondary" />
                      Great Customer Support
                    </li>
                  </ul>
                  <span className="border mx-2 my-10 border-accent/20"></span>
                  <div className="flex flex-col gap-8">
                    <div className="text-4xl sm:text-5xl font-bold flex flex-col gap-6">
                      <div>
                        $19
                        <span className="text-xl font-normal text-accent"> /Month</span>
                      </div>
                      <div className="text-accent text-lg font-normal">For Small Businesses</div>
                    </div>
                    <button className="w-full rounded-2xl p-5 font-semibold text-accent justify-center cursor-pointer hover:bg-secondary hover:text-white transition-all duration-200 border border-accent ease-in-out">
                      Choose Package
                    </button>
                  </div>
                </div>
    </div>
  )
}

export default GeneralPlan