import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// Page-wide smooth (inertial) wheel scrolling. Touch keeps the native feel,
// and visitors who ask for reduced motion get plain native scrolling.
export function initSmoothScroll() {
 if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 new Lenis({
  autoRaf: true,
  lerp: .1,
  wheelMultiplier: 1,
  allowNestedScroll: true,
  // Open dialogs (menu, cookie settings) scroll on their own; the page stays put behind them.
  prevent: node => Boolean(node.closest?.('dialog[open]')),
 });
}
