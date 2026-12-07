import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

export function registerGsap(): void {
  if (typeof window === 'undefined' || registered) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.defaults({
    ease: 'power3.out',
    duration: 0.9,
  });

  ScrollTrigger.config({
    ignoreMobileResize: true,
  });

  registered = true;
}

export { gsap, ScrollTrigger };
export default gsap;
