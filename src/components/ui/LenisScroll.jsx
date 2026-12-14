'use client';

import { useEffect, useRef } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

const OPTIONS = {
  autoRaf: false, // GSAP's ticker drives Lenis, so there is only one loop
  lerp: 0.1, // lower = floatier, higher = snappier
  anchors: { offset: -80 }, // set to your header height
  autoToggle: true, // pauses when <html> has overflow hidden
  stopInertiaOnNavigate: true, // no leftover momentum after clicking a link
};

export default function LenisScroll() {
  const lenisRef = useRef(null);

  // keep ScrollTrigger in sync with Lenis
  useLenis(ScrollTrigger.update);

  useEffect(() => {
    const update = (time) => lenisRef.current?.lenis?.raf(time * 1000);

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      gsap.ticker.lagSmoothing(500, 33); // GSAP defaults
    };
  }, []);

  return <ReactLenis root ref={lenisRef} options={OPTIONS} />;
}
