"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { QuoteForm } from "./QuoteForm";

const slides = [
  {
    image: "/images/hero-kaaba.jpg",
    alt: "Masjid al-Haram and the Kaaba at sunset",
    eyebrow: "Hajj 2027 bookings are now open",
    title: "A sacred journey, guided with care",
    text: "Akbari Golden and Platinum Hajj packages from Bengaluru, with flights, visa, ziyarat, meals and experienced moulvis.",
    href: "/hajj",
    cta: "View Hajj packages",
  },
  {
    image: "/images/hero-madinah.jpg",
    alt: "Al-Masjid an-Nabawi in Madinah",
    eyebrow: "Umrah from Karnataka",
    title: "Makkah and Madinah, planned around you",
    text: "Classic, family and custom Umrah journeys with support from our Mandya, Bengaluru and Mysuru offices.",
    href: "/umrah",
    cta: "Explore Umrah",
  },
  {
    image: "/images/ramadan-haram.jpg",
    alt: "Masjid al-Haram during Ramadan",
    eyebrow: "Ramadan 2027",
    title: "Worship in the Haram during Ramadan",
    text: "Ask us for first half, second half or longer Ramadan Umrah plans, with suhoor, iftar and group guidance arranged.",
    href: "/umrah/ramadan-umrah-2027",
    cta: "View Ramadan Umrah",
  },
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const onScroll = () => {
      setParallax(Math.min(window.scrollY, 420) * 0.22);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const slide = slides[index];

  return (
    <section className="relative z-0 overflow-hidden bg-green-950 text-white">
      {slides.map((item, slideIndex) => (
        <div
          key={item.image}
          className={`absolute inset-0 transition-opacity duration-700 ${
            slideIndex === index ? "opacity-100" : "opacity-0"
          }`}
          style={{ transform: `translateY(${parallax}px)` }}
        >
          <Image
            src={item.image}
            alt={item.alt}
            fill
            priority={slideIndex === 0}
            className={`object-cover ${slideIndex === index ? "hero-kenburns" : ""}`}
            sizes="100vw"
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-green-950/78 via-green-950/48 to-green-950/28" />
      <div className="container-page relative grid items-center gap-8 py-16 pb-28 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div key={slide.title} className="hero-copy max-w-2xl">
          <p className="label-glow text-sm font-bold uppercase tracking-[0.22em] text-gold-300">
            {slide.eyebrow}
          </p>
          <h1 className="sr-only">
            Akbari International Hajj and Umrah packages from Karnataka
          </h1>
          <p className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl">
            {slide.title}
          </p>
          <p className="mt-5 max-w-xl text-base leading-8 text-white/85 sm:text-lg">
            {slide.text}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={slide.href} className="btn-gold">
              {slide.cta}
            </Link>
            <Link href="/contact" className="btn-ghost">
              Talk to our team
            </Link>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              className="rounded-full border border-white/30 px-3 py-1 text-sm transition hover:border-gold-300 hover:bg-white/10"
              onClick={() => setIndex((current) => (current - 1 + slides.length) % slides.length)}
            >
              Prev
            </button>
            <button
              type="button"
              className="rounded-full border border-white/30 px-3 py-1 text-sm transition hover:border-gold-300 hover:bg-white/10"
              onClick={() => setIndex((current) => (current + 1) % slides.length)}
            >
              Next
            </button>
            <div className="flex gap-2">
              {slides.map((item, slideIndex) => (
                <button
                  key={item.image}
                  type="button"
                  aria-label={`Go to slide ${slideIndex + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    slideIndex === index ? "w-8 bg-gold-400" : "w-2.5 bg-white/50 hover:bg-gold-300"
                  }`}
                  onClick={() => setIndex(slideIndex)}
                />
              ))}
            </div>
          </div>
        </div>
        <div data-reveal="right">
          <QuoteForm compact />
        </div>
      </div>
    </section>
  );
}
