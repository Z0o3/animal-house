"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type GalleryImage = {
  src: string;
  alt: string;
  title: string;
  description: string;
};

export function GalleryCarousel({ images }: { images: readonly GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const selectSlide = (index: number) => {
    setActiveIndex((index + images.length) % images.length);
  };

  useEffect(() => {
    if (paused || images.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [images.length, paused]);

  if (images.length === 0) {
    return null;
  }

  const activeImage = images[activeIndex];

  return (
    <div
      className="gallery-carousel"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Galería de Veterinaria Animal House"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setPaused(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          selectSlide(activeIndex - 1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          selectSlide(activeIndex + 1);
        }
      }}
    >
      <div className="gallery-stage">
        {images.map((image, index) => (
          <figure
            className={`gallery-slide${index === activeIndex ? " is-active" : ""}`}
            aria-hidden={index !== activeIndex}
            key={image.src}
          >
            <Image
              className="gallery-main-image"
              src={image.src}
              alt={index === activeIndex ? image.alt : ""}
              fill
              sizes="(max-width: 760px) calc(100vw - 28px), 1120px"
              unoptimized
            />
          </figure>
        ))}

        <button
          className="gallery-arrow gallery-arrow-prev"
          type="button"
          aria-label="Ver foto anterior"
          onClick={() => selectSlide(activeIndex - 1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
        </button>
        <button
          className="gallery-arrow gallery-arrow-next"
          type="button"
          aria-label="Ver foto siguiente"
          onClick={() => selectSlide(activeIndex + 1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
        </button>

        <div className="gallery-caption" aria-live="polite">
          <span>{String(activeIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>
          <div>
            <strong>{activeImage.title}</strong>
            <p>{activeImage.description}</p>
          </div>
        </div>
      </div>

      <div className="gallery-thumbnails" aria-label="Elegir una foto">
        {images.map((image, index) => (
          <button
            className={`gallery-thumbnail${index === activeIndex ? " is-active" : ""}`}
            type="button"
            aria-label={`Ver foto ${index + 1}: ${image.title}`}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => selectSlide(index)}
            key={`${image.src}-thumbnail`}
          >
            <Image src={image.src} alt="" fill sizes="92px" unoptimized />
          </button>
        ))}
      </div>
      <p className="gallery-keyboard-hint">Usa las flechas o las miniaturas para recorrer las fotos.</p>
    </div>
  );
}
