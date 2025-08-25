'use client';

import { useMemo, useState } from 'react';
import Container from './container';
import MainCard from '../card/main';
import Image from 'next/image';
import Link from 'next/link';

export default function MainContent() {
  const [activeCategory, setActiveCategory] = useState(0);
  const categoryList = [
    { name: 'All', id: 0 },
    { name: 'Category 1', id: 1 },
    { name: 'Category 2', id: 2 },
    { name: 'Category 3', id: 3 },
  ];
  const dummy = useMemo(() => Array.from({ length: 5 }, (_, i) => i), []);

  return (
    <div>
      <Container>
        <div className="flex justify-between">
          <div className="flex text-lg font-semibold">
            {categoryList.map((category) => (
              <div
                key={category.id}
                className={`relative cursor-pointer px-2 border-b border-main-blue ${
                  activeCategory === category.id
                    ? 'text-main-blue font-bold'
                    : 'text-gray-600'
                }`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
                <div
                  className={`absolute bottom-0 left-0 h-[2px] bg-main-blue transition-all duration-300 ease-in-out ${
                    activeCategory === category.id ? 'w-full' : 'w-0'
                  }`}
                ></div>
              </div>
            ))}
          </div>
          <div className="">
            <input
              type="text"
              placeholder="Search"
              className="px-5 py-1 border border-gray-300 rounded-full bg-main-blue/60 text-white placeholder:text-white outline-none"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 h-fit">
            {dummy.map((_, i) => (
              <div key={i} className="rounded-2xl hover:shadow-lg">
                <Image
                  src="/sample.png"
                  alt="image"
                  width={1920}
                  height={1080}
                  className="w-full"
                />
                <div className="p-2">
                  <div className="font-semibold text-main-blue">tag</div>
                  <div className="font-semibold">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </div>
                  <div className="ellipsis text-gray-500">
                    sed do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua
                  </div>
                </div>
              </div>
            ))}{' '}
          </div>{' '}
          <div className="space-y-5">
            {dummy.map((_, i) => (
              <Link key={i} href={`/card-${i}`}>
                <MainCard key={i} id={`card-${i}`} />
              </Link>
            ))}{' '}
          </div>
        </div>
      </Container>
    </div>
  );
}
