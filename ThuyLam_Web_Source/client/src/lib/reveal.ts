export function reveal(delay = 0, offset: { x?: number; y?: number } = { y: 24 }) {
  return {
    className: "scroll-reveal",
    initial: { opacity: 0, ...offset },
    whileInView: { opacity: 1, x: 0, y: 0 },
    viewport: { once: true, amount: "some" as const },
    transition: { delay, duration: 0.55, ease: "easeOut" as const },
  };
}
