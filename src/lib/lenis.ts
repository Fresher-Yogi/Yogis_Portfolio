import type Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null): void {
  lenisInstance = instance;
}

export function getLenisInstance(): Lenis | null {
  return lenisInstance;
}

export function pauseLenis(): void {
  lenisInstance?.stop();
}

export function resumeLenis(): void {
  lenisInstance?.start();
}

export function scrollToSection(id: string, offset = 0): void {
  if (typeof document === 'undefined') {
    return;
  }

  const target = document.getElementById(id);

  if (!target) {
    return;
  }

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset, duration: 1.1 });
    return;
  }

  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
