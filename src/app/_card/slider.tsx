'use client'
import React from 'react'

import img1 from '../../assets/1.jpg'
import img2 from '../../assets/2.jpg'
import img3 from '../../assets/3.jpg'
import img4 from '../../assets/4.jpg'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react'

// Import Swiper styles
import 'swiper/css'
import { Autoplay} from 'swiper/modules';

import Image from 'next/image'
export default function Slider() {
  return (<>
    <Swiper className='bg-amber-200 w-[400px] mx-auto'
        modules={[Autoplay]}
      autoplay={{
  delay: 700,
  
}}
      spaceBetween={0}
      slidesPerView={1}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
    >
      <SwiperSlide>
        <Image src={img1} height={ 400} width={400} quality={100} alt=''/>
      </SwiperSlide>
         <SwiperSlide>
        <Image src={img2} height={ 400} width={400} quality={100} alt=''/>
      </SwiperSlide>
         <SwiperSlide>
        <Image src={img3} height={ 400} width={400} quality={100} alt=''/>
      </SwiperSlide>
         <SwiperSlide>
        <Image src={img4} height={ 400} width={400} quality={100} alt=''/>
      </SwiperSlide>
  
    </Swiper>
  </>
    
  )
}
