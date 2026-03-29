import React from 'react'
import { ArrowRight, Zap } from "lucide-react";
const Hero = () => {
  return (
    <div className='full p-12 bg-[#F3F9F3] flex'>
        <div className='w-[50%] '>
            <div className='flex text-sm gap-1 items-center text-[#006948] w-fit px-3  rounded-full bg-[#DAEBE1]'>
                <div className='p-1 rounded-full bg-[#006948]'></div>
                <p className='uppercase tracking-wide font-semibold'>academic excellence 2025</p>
            </div>
            <div  className='mt-6'>
                <p className='text-[#171D19] w-[90%] font-semibold text-7xl/16'>
                    Compare & Select From <span className='text-[#006948]'>top  100+ </span>Online Universities
                </p>
                <p className='mt-6 text-[#536176] w-[75%] text-l text-base/6 font-semibold'>
                    Navigate your academic future with precision. We curate, you choose. Access unbiased comparisons and expert guidance for India's premier online degrees.
                </p>
            </div>
            <div className='flex gap-4 mt-6'>
                <div className='bg-[#006948] flex gap-1 px-6 py-3 rounded-xl w-fit text-white font-semibold hover:cursor-pointer '>
                    Find My University <ArrowRight/>
                </div>
                <div  className=' flex gap-1 px-6 py-3 rounded-xl w-fit text-[#006948] border-2 font-semibold hover:cursor-pointer' >
                    Speak to expert
                </div>
            </div>
        </div>
        <div>
            <p>image</p>
        </div>
    </div>
  )
}

export default Hero