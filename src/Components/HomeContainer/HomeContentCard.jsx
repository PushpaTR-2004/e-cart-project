import React from 'react'
import { Link } from 'react-router-dom'

const HomeContentCard = ({ ImgUrl, title, desc, price, id }) => {

  return (
    <div className='w-[250px] h-[350px]  bg-[#e0ddd8] shadow-xl/40
    flex flex-col items-center justify-center rounded-md gap-2 '>
      <img className='w-[55%] h-[60%] px-2 py-3 ' src={ImgUrl} />
      <div className='w-full h-[20%] text-center'>
        <h1 className='font-bold font-sans text-blue-600'>{title.slice(0, 20)}</h1>
        <p className='font-semibold text-center'>{desc.slice(0, 50)}</p>
      </div>
      
      <div className='w-full h-[30%] flex flex-wrap justify-evenly'>
        <h1 className='text-green-500 font-bold'>
          $ {price}
        </h1>
        <Link to={"/productDetails/" + id}>
          <button className=' px-1 py-1 cursor-pointer
          border-2 border-black bg-[#ff4c4c] rounded-md text-white '>
            View Info
          </button>
        </Link>
      </div>
    </div>
  )
}

export default HomeContentCard