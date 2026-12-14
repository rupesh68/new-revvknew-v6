'use client';

import { useEffect, useRef } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

const OPTIONS = {
  autoRaf: false,
  lerp: 0.1,
  anchors: { offset: -80 },
  autoToggle: true,
  stopInertiaOnNavigate: true,
};

export default function LenisScroll() {
  const lenisRef = useRef(null);

  useLenis(ScrollTrigger.update);

  useEffect(() => {
    const update = (time) => lenisRef.current?.lenis?.raf(time * 1000);

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // Ensures ScrollTrigger positions match final layout after hydration/fonts
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(update);
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, []);

  return <ReactLenis root ref={lenisRef} options={OPTIONS} />;
}
