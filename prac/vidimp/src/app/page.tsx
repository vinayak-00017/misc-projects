'use client'
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {

const [isClient, setIsClient] = useState(false);

useEffect(() => {
  setIsClient(true);
}, []);

  return (
    <section
    className='relative w-full bg-black'
  >
    <div
      className='flex-center h-5/6 w-full flex-col'
    >
      <p
        className='hero-title'
      >
        iPhone 15 Pro
      </p>
      {isClient && (
        <video autoPlay src='hero.mp4'></video>
      )}
    </div>
  </section>
  );
}
