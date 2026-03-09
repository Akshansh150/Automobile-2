import React from 'react'
import { IoIosAddCircleOutline } from "react-icons/io";
import { FaRegListAlt } from "react-icons/fa";
import { SiTicktick } from "react-icons/si";
import { useNavigate } from 'react-router-dom';

function Sidebar() {
    let navigate = useNavigate()
  return (
    <div className='w-[15%] min-h-[100vh] border-r-[1px] py-[40px] fixed left-0 top-0 bg-[#f0a417]'>
        <div className='flex flex-col gap-6 pt-[40px] pl-[20%] text-[15px] text-black'>

            <div className='flex items-center justify-center md:justify-start gap-3 cursor-pointer hover:text-[20px]' onClick={()=>navigate('/add')}>
                <IoIosAddCircleOutline className='w-[20px] h-[20px]'/>
                <p className='hidden md:block'>Add Items</p>

            </div>
               <div className='flex items-center justify-center md:justify-start gap-3 cursor-pointer hover:text-[20px]' onClick={()=>navigate('/lists')}>
                <FaRegListAlt className='w-[20px] h-[20px]'/>
                <p className='hidden md:block'>List Items</p>

            </div>
               <div className='flex items-center justify-center md:justify-start gap-3 cursor-pointer hover:text-[20px]' onClick={()=>navigate('/orders')}>
                <SiTicktick className='w-[20px] h-[20px]'/>
                <p className='hidden md:block'>View Orders</p>

            </div>
        </div>
      
    </div>
  )
}

export default Sidebar
