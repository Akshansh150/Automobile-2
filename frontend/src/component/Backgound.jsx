import React from 'react'
import back1 from "../assets/xpluse cutout.webp"
import back2 from "../assets/ktm 390ad.webp"
import back3 from "../assets/brand .webp"
import back4 from "../assets/top_box_.webp"

function Backgound({heroCount}) {
  
    if(heroCount === 0){
        return  <img src={back2} alt="" className='w-[100%] h-[100%]  float-left overflow-auto  object-cover'/>
    }else if(heroCount === 1){
       return  <img src={back1} alt="" className='w-[100%] h-[100%] float-left overflow-auto  object-cover'/>

    }else if(heroCount === 2){
       return  <img src={back3} alt="" className='w-[100%]  h-[100%] float-left overflow-auto  object-cover'/>

    }else if(heroCount === 3){
       return  <img src={back4} alt="" className='w-[100%] h-[100%] float-left overflow-auto  object-cover'/>

    }
  
}

export default Backgound
