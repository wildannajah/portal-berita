import Carousel from '@/components/carousel';
import MainContent from '@/components/main-content';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function AppPage() {
  return (
    <div className="pt-10">
      <Image
        src={'/next.svg'}
        width={200}
        height={200}
        alt={''}
        className="layout-container"
      />
      <div className="layout-container pt-5 text-2xl text-main-blue font-bold">
        Lorem ipsum dolor sit amet{' '}
      </div>
      <div className="layout-container pt-5 text-xl">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit{' '}
      </div>
      <Carousel />
      <MainContent />
    </div>
  );
}
