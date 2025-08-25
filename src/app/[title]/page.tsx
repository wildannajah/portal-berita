import MainCard from '@/components/card/main';
import { Icon } from '@iconify/react/dist/iconify.js';
import Image from 'next/image';
import Link from 'next/link';
import { unstable_ViewTransition as ViewTransition } from 'react';

export default async function AppPage({
  params,
}: {
  params: { title: string };
}) {
  const dummy = Array.from({ length: 4 }, (_, i) => i);
  const { title } = await params;
  return (
    <div className="pt-10 layout-container">
      <Link href={'/'}>
        <Image
          src={'/next.svg'}
          width={200}
          height={200}
          alt={''}
          // className="layout-container"
          priority
        />
      </Link>
      <div className="pt-5 text-2xl text-main-blue font-bold">
        Lorem ipsum dolor sit amet{' '}
      </div>
      <div className=" pt-5 text-xl">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit{' '}
      </div>
      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-8 space-y-5">
          <ViewTransition name={`image-${title}`}>
            <Image src={'/sample.png'} width={1920} height={1080} alt={''} />
          </ViewTransition>
          <div className="flex space-x-5">
            <div className="flex space-x-2 items-center">
              <Icon icon={'solar:calendar-linear'} className="text-2xl" />
              <div>7 April 2025</div>
            </div>
            <div className="flex space-x-2 items-center">
              <Icon icon={'mdi-light:eye'} className="text-2xl" />
              <div>612</div>
            </div>
          </div>
          <ViewTransition name={`title-${title}`}>
            <div>title</div>
          </ViewTransition>
          <div>description</div>
        </div>
        <div className="col-span-4">
          <div className="space-y-5">
            {dummy.map((_, i) => (
              <MainCard key={i} id={`detail-${i}`} />
            ))}{' '}
          </div>
        </div>
      </div>
    </div>
  );
}
