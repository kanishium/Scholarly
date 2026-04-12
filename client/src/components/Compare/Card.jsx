import { CircleCheck, Scale } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom';

const Card = ({el}) => {
    const Icon=el.icon;

  return (
    <div  className=" col-span-1 bg-white p-8 rounded-2xl transition-all duration-400 hover:-translate-y-2 hover:shadow-xl">
          <Icon className="text-[#006948] w-10 h-10 bg-green-200  rounded-lg p-2  " />
          <div className="mt-5">  
            <h1 className="text-xl font-semibold">{el.title}</h1>
            <p className="text-sm mt-3 w-[90%] text-[#536176]">
                {el.description}
            </p>
            <ul className="space-y-2 mt-5 ">
              <li className="flex gap-1">
                <CircleCheck className="p-1 text-[#006948] "/> <span className="">{el.features[0]}</span>
              </li>
              <li className="flex gap-1">
                <CircleCheck className="p-1 text-[#006948]" /> <span>{el.features[1]}</span>
              </li>
            </ul>
          </div>
          <Link to={"/courses"} className="flex items-center justify-center py-3 rounded-xl w-full text-center duration-200 text-[#006948] hover:bg-[#006948] hover:text-white mt-5 border-2 font-semibold hover:cursor-pointer">
            Compare Now                 
          </Link>
        </div>
  )
}

export default Card