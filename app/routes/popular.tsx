//  import React, { useRef, useState } from 'react';
// // Import Swiper React components
// import { Swiper, SwiperSlide } from 'swiper/react';

// // Import Swiper styles
// import 'swiper/css';
// import 'swiper/css/pagination';

// import './styles.css';

 
// import { Pagination } from 'swiper/modules';

// export default function App() {
//   return (
//     <div className='mt-62 h-[50em]'>
//       <div className='w-full flex justify-center items-center mb-28'>
//         <p className="text-2xl text-shadow-2xs text-shadow-amber-700 rounded-tl-4xl milonga-regular rounded-br-4xl w-fit lg:text-5xl  p-3 lg:p-5 text-[#001DA0]  ">
//           Featured Products
//         </p>
//       </div>
//      <div className="relative w-full h-[300px] overflow-hidden">
//  <div className=' '> 
//         {/* Left gradient */}
//         <div className="absolute left-0 top-0 z-10 h-full w-20 
//           bg-gradient-to-r from-[#cbccd4] to-transparent 
//           pointer-events-none">
//         </div>
     
//       <Swiper
//         slidesPerView={1}
//         spaceBetween={10}
//         pagination={{
//           clickable: true,
//         }}
//         breakpoints={{
//           640: {
//             slidesPerView: 2,
//             spaceBetween: 20,
//           },
//           768: {
//             slidesPerView: 4,
//             spaceBetween: 40,
//           },
//           1024: {
//             slidesPerView: 5,
//             spaceBetween: 50,
//           },
//         }}
//         modules={[Pagination]}
//         className="mySwiper   "
//       >
//         <SwiperSlide>
//          <div className='flex flex-col'>
//           <div>
//             <img src='Yemac-Ready-To-Wear.png' alt='Yemac Ready-To-Wear Beautiful Ankara Dress'    className="w-full h-full object-cover object-contain"/>
//           </div>
//           <div>
//             <p className='text-blue-600'>
//               Ready-To-Wear Ankara Top
//             </p>
//           </div>
//           </div>
//           </SwiperSlide>
//         <SwiperSlide> 
//           <div>
//             <img  src='/Ankara1.webp' alt='Beautiful Floral Ankara'/>
//           </div>
//         </SwiperSlide>
//         <SwiperSlide>Slide 3</SwiperSlide>
//         <SwiperSlide>Slide 4</SwiperSlide>
//         <SwiperSlide>Slide 5</SwiperSlide>
//         <SwiperSlide>Slide 6</SwiperSlide>
//         <SwiperSlide>Slide 7</SwiperSlide>
//         <SwiperSlide>Slide 8</SwiperSlide>
//         <SwiperSlide>Slide 9</SwiperSlide>
//       </Swiper>
//        <div className="absolute right-0 top-0 z-10 h-full w-20 
//           bg-gradient-to-l from-[#cbccd4] to-transparent 
//           pointer-events-none">
//         </div>
// </div>
//      </div>   
     
//     </div>
//   );
// }


 
import { Virtual, Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import { useState } from 'react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import './styles.css';

export default function Popular() {

  const [swiperRef, setSwiperRef] = useState<SwiperInstance | null>(null);

  const [slides] = useState([
    {
      id: "1",
      image: "/Yemac-Ready-To-Wear.png",
      price: "15.000",
      title: "Ready-To-Wear Ankara Floral Top",
      description: "Beautifully crafted Ankara pieces for every occasion.",
    },
    {
      id: "2",
      image: "/lace.PNG",
        price: "25.000",
      title: "Embroidered cord lace fabric with sequin detailing",
      description: "Elegant lace fabrics for special occasions.",
    },
    {
      id: "3",
      image: "/Folded Indigo Adire Fabric Stack.png",
        price: "18.000",
      title: "Beautiful Adire Collection",
      description: "Explore our beautiful traditional Adire fabrics.",
    },
  ]);

  const slideTo = (index: number) => {
    swiperRef?.slideTo(index);
  };

  return (
    <div className='mt-52'>
      <div className='w-full flex justify-center text-center text-[#001DA0] text-5xl milonga-regular mb-33'>
        <p className='border-b border-b-[#001DA0]'>Popular Products</p>
      </div>
      <Swiper
        modules={[Virtual, Navigation, Pagination, Autoplay,]}
        onSwiper={setSwiperRef}
        
        slidesPerView={3}
         breakpoints={{
          320:{
             slidesPerView: 2,
      spaceBetween: 30,
          }
         }}
        centeredSlides={true}
        spaceBetween={30}
        autoplay={{
        delay: 4500, 
          disableOnInteraction: true,
        }}
        navigation={true}
        virtual
      >

        {slides.map((slide, index) => (
          <SwiperSlide key={slide.id} virtualIndex={index}>

            <div className="flex flex-col gap-3 w-full h-full items-center">

              <div>
                <img
                  src={slide.image}
                  alt={slide.title}
                  className=" w-72 h-52  object-contain  rounded-xl"
                />
              </div>

              <div>
                <h3 className="text-blue-600 font-semibold">
                  {slide.title}
                </h3>

                <p className="text-gray-500 text-sm">
                  {slide.description}
                </p>

                 <div className='flex items-center gap-6 mt-4'>
                  <p className='text-[#001DA0] milonga-regular'>#{slide.price}</p>
                
                  <div className='bg-[#001DA0] text-white w-fit p-2 text-sm lg:text-xl rounded-2xl milonga-regular'>
                  <p>Quick View</p>
                </div>
                </div>

               
              </div>

            </div>

          </SwiperSlide>
        ))}

      </Swiper>

      <div className="append-buttons">
        <button onClick={() => slideTo(0)}>
          Slide 1
        </button>

        <button onClick={() => slideTo(1)}>
          Slide 2
        </button>

        <button onClick={() => slideTo(2)}>
          Slide 3
        </button>
      </div>
    </div>
  );
}
 