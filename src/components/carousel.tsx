'use client';

// import useResponsive from '@/hooks/use-responsive';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { useMemo } from 'react';
import MainCard from './card/main';
import Link from 'next/link';

export default function Carousel() {
  // const isDesktop = useResponsive('up', 'sm');
  const dummy = useMemo(() => Array.from({ length: 5 }, (_, i) => i), []);
  return (
    <div className="justify-center flex layout-container">
      <Swiper
        slidesPerView={1}
        centeredSlides
        spaceBetween={30}
        navigation
        pagination={{
          clickable: true,
        }}
        loop
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        modules={[Navigation, Pagination]}
        className="mySwiper"
      >
        {dummy.map((_, i) => (
          <SwiperSlide key={i}>
            <Link href={`/carousel-${i}`}>
              <MainCard carousel id={`carousel-${i}`} />
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
