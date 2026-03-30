import React from 'react'
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { TbDeviceAnalytics } from "react-icons/tb";

const SidebarList = () => {
    return (
        <>
            <div>
                <div>
                    <p className='leading-[1.66] mb-[0.35em] text-[#121926] text-[0.875rem] font-medium p-[6px] mt-2'>Dashboard</p>
                    <div className='flex flex-row items-center gap-5 bg-orange-100 rounded py-[10px] px-[16px] mb-1 cursor-pointer'>
                        <MdOutlineSpaceDashboard size={20} className='text-orange-400'/>
                        <p className='mb-[4px] mt-[4px] text-orange-500 text-[0.875rem] font-medium'>Default</p>
                    </div>
                    <div className='flex flex-row items-center gap-5 rounded py-[10px] px-[16px] mb-1 cursor-pointer hover:bg-orange-100 text-gray-800 hover:text-orange-500'>
                        <TbDeviceAnalytics size={20}/>
                        <p className='mb-[4px] mt-[4px] text-[0.875rem] '>Analytics</p>
                    </div>
                    <hr className="flex-grow border-t border-gray-200" />
                </div>
                <div>
                    <p className='leading-[1.66] mb-[0.35em] text-[#121926] text-[0.875rem] font-medium p-[6px] mt-2'>Setup</p>
                    <div className='flex flex-row items-center gap-5 rounded py-[10px] px-[16px] mb-1 cursor-pointer hover:bg-orange-100 text-gray-800 hover:text-orange-500'>
                        <MdOutlineSpaceDashboard size={20} />
                        <p className='mb-[4px] mt-[4px] text-[0.875rem] '>Category</p>
                    </div>
                    <div className='flex flex-row items-center gap-5 rounded py-[10px] px-[16px] mb-1 cursor-pointer hover:bg-orange-100 text-gray-800 hover:text-orange-500'>
                        <TbDeviceAnalytics size={20}/>
                        <p className='mb-[4px] mt-[4px] text-[0.875rem] '>Items</p>
                    </div>
                    <hr className="flex-grow border-t border-gray-200" />
                </div>
            </div>
           
            
        </>
    )
}

export default SidebarList;