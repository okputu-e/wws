"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { slidesData } from "@/app/data/slides";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setCurrent((prev) => (prev + 1) % slidesData.length),
      3000
    );

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="gradient-primary relative w-full h-[400px] overflow-hidden rounded-2xl">
      {slidesData.map((slide, index) => (
        <section
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.img}
            alt={slide.title}
            fill
            className="object-cotain"
            priority
          />
        </section>
      ))}
    </section>
  );
}
