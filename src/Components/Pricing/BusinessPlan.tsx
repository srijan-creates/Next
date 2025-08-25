import { GoDotFill } from 'react-icons/go'

const BusinessPlan = () => {
  return (
    <div>
        <div className="bg-primary text-white flex flex-col gap-4 p-8 sm:p-10 md:p-12 rounded-2xl">
                  <div className="flex flex-col gap-2 my-5">
                    <span className="font-medium text-2xl">Business Plan</span>
                    <span>For Small Businesses</span>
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
                    <li className="flex items-center gap-2 font-medium">
                      <GoDotFill size={10} className="text-secondary" />
                      Automation templates
                    </li>
                    <li className="flex items-center gap-2 font-medium">
                      <GoDotFill size={10} className='text-secondary' />
                      Great Customer Support
                    </li>
                  </ul>
                  <span className="border mx-2 my-10 border-accent/20"></span>
                  <div className="flex flex-col gap-8">
                    <div className="text-4xl sm:text-5xl font-bold flex flex-col gap-6">
                      <div>
                        $53
                        <span className="text-xl font-normal"> /Month</span>
                      </div>
                      <div className="text-lg font-normal">For Small Businesses</div>
                    </div>
                    <button className="btn2 w-full hover:bg-white hover:text-black">Choose Package</button>
                  </div>
                </div>
    </div>
  )
}

export default BusinessPlan