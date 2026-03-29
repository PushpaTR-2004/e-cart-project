import React from 'react'

const Footer = () => {
  return (
    <div className='border-t-3 border-white'>
        <div>
                <div className='bg-[url("https://media.istockphoto.com/id/1492815833/photo/vintage-theatrical-clothes-in-dressing-room.jpg?s=612x612&w=0&k=20&c=NmNUraqyUHN62LrLcEhiy33OZuYDq2p1NIQOs5FllqA=")] 
                h-100 w-full bg-cover bg-center pt-20 '>
                <div className=' flex flex-col justify-stretch pl-[950px] text-white gap-y-2'>
                    <h1 >Need Help</h1>
                    <h1 >We are here to Help</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, quae!</p>
                    <button className='w-30 h-10 border border-2 bg-black rounded-md'>Contact Us</button>
                </div>
            </div>
        </div>
        <div className=' w-full flex justify-between p-15 bg-[#403f3f] text-gray-500'>
            <ul >
                <h1 className='text-xl font-semibold text-white tracking-wide'>Contact</h1>
                <li><h3>123456789</h3></li>
                <li><h3>abc@gmail.com</h3></li>
            </ul>
            <ul >
                <h1 className='text-xl font-semibold text-white tracking-wide'>Shop</h1>
                <li><h3>Tops</h3></li>
                <li><h3>Bottom</h3></li>
                <li><h3>Outwear</h3></li>
                <li><h3>New In</h3></li>
                <li><h3>About</h3></li>
                <li><h3>Blog</h3></li>
            </ul>
            <ul >
                <h1 className='text-xl font-semibold text-white tracking-wide'>Category</h1>
                <li><h3>Cookies</h3></li>
                <li><h3>Payments</h3></li>
                <li><h3>Terms & Condition</h3></li>
                <li><h3>Privacy Policy</h3></li>
                <li><h3>Security</h3></li>
            </ul>
            <ul >
                <li> <h1 className='text-xl font-semibold text-white tracking-wide'>NewsLetter</h1></li>
                <li><p>Be the first one to here obut us</p></li>
                <li><input type="email" placeholder='your email address 'className=' border border-white ' /></li>
            </ul>
        </div>
    </div>
  )
}

export default Footer