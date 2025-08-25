import Image from 'next/image';
import { Icon } from '@iconify/react';
import clsx from 'clsx';
import { unstable_ViewTransition as ViewTransition } from 'react';

export default function MainCard({
  carousel = false,
  id,
}: {
  carousel?: boolean;
  id: string;
}) {
  return (
    <div className="aspect-video relative rounded-xl">
      <ViewTransition name={`image-${id}`}>
        <Image
          src="/sample.png"
          alt="image"
          width={1920}
          height={1080}
          className="w-full h-full object-cover rounded-xl"
        />
      </ViewTransition>

      <div
        className={clsx(
          'absolute bottom-0 w-full min-h-1/3 backdrop-blur-xs bg-main-blue/60 text-white rounded-b-xl p-10 flex flex-col justify-between',
          !carousel && 'p-2!',
        )}
      >
        <div className="space-y-3">
          <ViewTransition name={`title-${id}`}>
            <div
              className={clsx('text-3xl font-semibold', !carousel && 'text-sm')}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit
            </div>
          </ViewTransition>
          <div className={clsx('text-sm', !carousel && 'hidden')}>
            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur
          </div>
        </div>
        <div className={clsx('flex justify-between', !carousel && 'hidden')}>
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
          <div className="flex space-x-2">
            <div className="border border-white rounded-full px-3">label</div>
            <div className="border border-white rounded-full px-3">label</div>
          </div>
        </div>
      </div>
    </div>
  );
}
