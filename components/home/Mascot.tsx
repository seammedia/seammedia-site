"use client";

import Image from "next/image";
import { useRef } from "react";
import s from "./home.module.css";

export default function Mascot() {
  const creature = useRef<HTMLImageElement>(null);
  const turn = useRef(1);

  function poke() {
    const image = creature.current;
    if (!image) return;
    image.getAnimations().forEach(animation => animation.cancel());
    turn.current *= -1;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      image.animate([{ filter: "hue-rotate(120deg)" }, { filter: "none" }], 500);
      return;
    }
    const angle = turn.current;
    image.animate([
      { transform: "none" },
      { transform: "translateY(5%) scale(1.08,.86)", offset: .16 },
      { transform: `translateY(-10%) rotate(${angle * 18}deg) scale(.97,1.06)`, offset: .43 },
      { transform: `translateY(1%) rotate(${angle * -6}deg) scale(1.04,.98)`, offset: .7 },
      { transform: `rotate(${angle * 3}deg)`, offset: .86 },
      { transform: "none" }
    ], { duration: 800, easing: "ease-in-out" });
  }

  return (
    <button className={s.art} type="button" onClick={poke} aria-label="Poke the fluffy orange mascot with the stitched SM logo">
      <span className={s.float}>
        <Image ref={creature} src="/images/home/sm-stitched.webp" alt="" width={1254} height={1254} preload unoptimized />
      </span>
      <svg className={s.rays} viewBox="0 0 90 85" fill="currentColor" aria-hidden="true">
        <path d="M3 52Q4 48 10 50Q31 58 41 69Q42 74 36 72L5 58Q1 56 3 52ZM24 10Q29 7 33 15L53 50Q54 55 49 53Q37 41 23 17Q21 12 24 10ZM68 4Q74 3 74 12L73 39Q72 44 68 40L64 11Q63 5 68 4Z"/>
      </svg>
      <svg className={s.note} viewBox="0 0 146 118" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M112 73C114 37 83 14 58 19C42 22 47 42 62 38C83 33 70 6 27 9M41 2L26 9L38 21" />
        <g transform="translate(5 85) rotate(-6) skewX(-10)">
          <path d="M6 4L4 27M1 7C25 -6 32 11 6 16M31 12C22 11 18 29 26 27C32 26 36 12 31 12ZM42 0L39 26M51 11L40 19L51 27M56 21C71 16 65 7 59 13C51 22 56 33 69 23M82 12L81 26C86 8 93 6 91 25C95 9 102 7 101 19Q100 31 106 24M110 21C126 16 119 7 113 13C105 22 111 33 123 23M133 3L130 19M129 26L129 27" />
        </g>
      </svg>
    </button>
  );
}
