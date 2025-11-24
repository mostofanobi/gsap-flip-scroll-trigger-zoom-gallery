"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, Flip, useGSAP);

const images = [
  "./images/1.jpg",
  "./images/2.jpg",
  "./images/3.jpg",
  "./images/4.jpg",
  "./images/5.jpg",
  "./images/6.jpg",
  "./images/7.jpg",
  "./images/8.jpg",
  "./images/9.jpg",
];

export default function GalleryZoom() {
  const containerRef = useRef(null);
  const galleryItemsRef = useRef([]);
  const centerImgRef = useRef(null);

  useGSAP(
    () => {
      const galleryItems = galleryItemsRef.current.filter(Boolean);

      galleryItems.forEach((el) => el.classList.add("flip"));

      const elementsToFlip = centerImgRef.current
        ? [...galleryItems, centerImgRef.current]
        : galleryItems;

      const state = Flip.getState(elementsToFlip, {
        props: "borderRadius",
      });

      galleryItems.forEach((el) => el.classList.remove("flip"));

      Flip.to(state, {
        scale: true,
        simple: true,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "center center",
          end: "+=300%",
          scrub: true,
          pin: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <>
      <section className="h-[80vh] grid place-content-center">
        <h1 className="text-6xl uppercase leading-normal">
          Echoes <br /> of Time
        </h1>
      </section>

      <section
        ref={containerRef}
        className="h-screen grid place-content-center overflow-hidden"
      >
        <div className="gallery grid justify-center content-center gap-[1vw] grid-cols-[repeat(3,auto)] grid-rows-[repeat(3,auto)] h-[110vh]">
          {images.map((img, i) =>
            i === 4 ? (
              <div
                key={i}
                ref={(el) => (galleryItemsRef.current[i] = el)}
                className="h-[33vh] w-[33vw] rounded-[1vw] overflow-hidden [&.flip]:w-screen [&.flip]:h-screen [&.flip]:rounded-none"
              >
                <div
                  ref={centerImgRef}
                  className="size-full bg-center bg-cover scale-200 [&_.flip]:scale-100"
                  style={{ backgroundImage: `url(${img})` }}
                />
              </div>
            ) : (
              <div
                key={i}
                ref={(el) => (galleryItemsRef.current[i] = el)}
                className="h-[33vh] w-[33vw] rounded-[1vw] bg-center bg-cover [&.flip]:w-screen [&.flip]:h-screen [&.flip]:rounded-none"
                style={{ backgroundImage: `url(${img})` }}
              />
            )
          )}
        </div>
      </section>

      <section className="h-screen grid place-content-center">
        <h1 className="text-6xl uppercase leading-normal">
          In Quiet <br /> Reverie
        </h1>
      </section>
    </>
  );
}
