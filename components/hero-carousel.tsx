"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import type { MouseEvent } from "react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const slides = [
  {
    src: "/bicc.jpg",
    alt: "อาคารวิทยาลัยการอาชีพบางปะกง",
    position: "object-center",
  },
  {
    src: "/hero-2.png",
    alt: "บรรยากาศวิทยาลัยการอาชีพบางปะกง",
    position: "object-center",
  },
];

const autoSlides = [...slides, ...slides];

export function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isManualMode, setIsManualMode] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const showPrevious = () => {
    setIsManualMode(true);
    setActiveSlide((current) =>
      current === 0 ? slides.length - 1 : current - 1,
    );
  };

  const showNext = () => {
    setIsManualMode(true);
    setActiveSlide((current) =>
      current === slides.length - 1 ? 0 : current + 1,
    );
  };

  const handlePrevious = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    showPrevious();
  };

  const handleNext = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    showNext();
  };

  useEffect(() => {
    if (!isManualMode) {
      return;
    }

    const timer = window.setTimeout(() => {
      setActiveSlide((current) =>
        current === slides.length - 1 ? 0 : current + 1,
      );
    }, 12000);

    return () => window.clearTimeout(timer);
  }, [activeSlide, isManualMode]);

  const handleTouchEnd = (touchEnd: number) => {
    if (touchStart === null) {
      return;
    }

    const distance = touchStart - touchEnd;

    if (Math.abs(distance) > 40) {
      if (distance > 0) {
        showNext();
      } else {
        showPrevious();
      }
    }

    setTouchStart(null);
  };

  const visibleSlides = isManualMode ? slides : autoSlides;
  const visibleSlideCount = visibleSlides.length;

  return (
    <section className="relative h-80 overflow-hidden border-b border-blue-100 bg-white sm:h-105 lg:h-125">
      <div
        className={cn(
          "flex h-full transition-transform duration-1500 ease-[cubic-bezier(0.83,0,0.17,1)] motion-reduce:transition-none",
          isManualMode ? "" : "hero-carousel-track",
        )}
        style={
          isManualMode
            ? {
                width: `${visibleSlideCount * 100}%`,
                transform: `translateX(-${activeSlide * (100 / slides.length)}%)`,
              }
            : { width: `${visibleSlideCount * 100}%` }
        }
        onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
        onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0].clientX)}
      >
        {visibleSlides.map((slide, index) => (
          <div
            key={`${slide.src}-${index}`}
            className="relative h-full overflow-hidden bg-white"
            style={{ width: `${100 / visibleSlideCount}%` }}
          >
            <Image
              src={slide.src}
              alt={index >= slides.length ? "" : slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className={cn("object-cover", slide.position)}
            />
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-blue-950/60 via-blue-950/20 to-transparent" />

      <div className="absolute inset-y-0 left-4 z-20 flex items-center sm:left-6">
        <button
          type="button"
          aria-label="ภาพก่อนหน้า"
          onClick={handlePrevious}
          className="pointer-events-auto grid size-12 touch-manipulation cursor-pointer select-none place-items-center rounded-full border-0 bg-white/25 p-0 text-white backdrop-blur-sm transition hover:bg-white/55 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ChevronLeft className="size-6 stroke-[1.75]" aria-hidden="true" />
        </button>
      </div>

      <div className="absolute inset-y-0 right-4 z-20 flex items-center sm:right-6">
        <button
          type="button"
          aria-label="ภาพถัดไป"
          onClick={handleNext}
          className="pointer-events-auto grid size-12 touch-manipulation cursor-pointer select-none place-items-center rounded-full border-0 bg-white/25 p-0 text-white backdrop-blur-sm transition hover:bg-white/55 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ChevronRight className="size-6 stroke-[1.75]" aria-hidden="true" />
        </button>
      </div>

      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`ไปยังภาพที่ ${index + 1}`}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              setIsManualMode(true);
              setActiveSlide(index);
            }}
            className={cn(
              "pointer-events-auto h-3 touch-manipulation cursor-pointer select-none rounded-full border-0 p-0 transition-all",
              index === activeSlide
                ? "w-8 bg-white"
                : "w-2.5 bg-white/60 hover:bg-white",
            )}
          />
        ))}
      </div>
    </section>
  );
}
