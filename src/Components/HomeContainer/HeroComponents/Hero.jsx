import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination, Scrollbar } from 'swiper/modules';
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/autoplay'
//  import 'swiper/css/scrollbar'

const Hero = () => {
  return (
    <>
      <Swiper modules={[Navigation, Pagination, Scrollbar, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        // scrollbar={{dragClass:true}}
        className='w-full h-[70vh]'
        autoplay={{
          delay: 2500,
          pauseOnMouseEnter: true,
          disableOnInteraction: false
        }}
        loop:true
      >
        <SwiperSlide><img className="w-full h-full object-cover" 
          src="https://zola.in/cdn/shop/articles/TPWW.jpg?v=1689578145" alt=""/>

        </SwiperSlide>
        <SwiperSlide><img className="w-full h-full object-cover" 
          src="https://cms.landmarkshops.in/cdn-cgi/image/w=1232,q=85,fit=cover/LS-Fest/LS-new/LS-MEN-11modularblock-Desk-A-Men-20Mar26.jpg" alt=""/>

        </SwiperSlide>
        <SwiperSlide><img className="w-full h-full object-cover"
          src="https://www.manyavar.com/on/demandware.static/-/Library-Sites-ManyavarSharedLibrary/default/dw0ecd2c4f/wedding%20blogs/Exploring%20All%20Kinds%20of%20Indian%20Menswear_D%20copy.jpg" alt="" />
        </SwiperSlide>
        <SwiperSlide><img className="w-full h-full object-cover" 
          src="https://www.shoppre.com/img/st-kd.jpg" alt="" />
        </SwiperSlide>
      </Swiper>

    </>
  )
}

export default Hero