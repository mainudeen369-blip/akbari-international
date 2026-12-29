"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

function isInViewport(node: HTMLElement) {
  const rect = node.getBoundingClientRect();
  return rect.top < window.innerHeight * 0.94 && rect.bottom > 40;
}

export function MotionRoot() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      setProgress(value);
      setShowTop(window.scrollY > 520);
      document.documentElement.classList.toggle("is-scrolled", window.scrollY > 18);
      document.documentElement.style.setProperty("--scroll-progress", value.toFixed(4));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    if (reduce) {
      nodes.forEach((node) => node.classList.add("is-in"));
      root.classList.add("js-motion");
      return () => root.classList.remove("js-motion");
    }

    nodes.forEach((node) => {
      if (isInViewport(node)) node.classList.add("is-in");
    });
    root.classList.add("js-motion");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );

    nodes.forEach((node) => {
      if (!node.classList.contains("is-in")) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    return () => document.documentElement.classList.remove("js-motion");
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden>
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <aside className="pilgrim-path" aria-hidden>
        <span className="pilgrim-path-fill" />
        <span className="pilgrim-path-marker" />
        <span className="pilgrim-path-label">Journey</span>
      </aside>
      {showTop ? (
        <button
          type="button"
          className="back-to-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      ) : null}
    </>
  );
}
