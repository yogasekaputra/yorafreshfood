import { useRef, useState, useEffect } from "react";

function stride(el) {
  return el.children[1].offsetLeft - el.children[0].offsetLeft;
}
function move(el) {
  const end = el.scrollWidth - el.clientWidth;
  if (end <= 1 || el.children.length < 2) return;
  const width = stride(el);
  const left =
    el.scrollLeft >= end - 2
      ? 0
      : (Math.round(el.scrollLeft / width) + 1) * width;
  el.scrollTo({
    left,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
export function Carousel({ id, label, delay, children }) {
  const rail = useRef(null);
  const [paused, setPaused] = useState(false);
  const [touching, setTouching] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (paused || touching) return;
    const el = rail.current;
    const timer = setInterval(() => {
      if (
        document.hidden ||
        document.querySelector('[role="dialog"], dialog[open]') ||
        el.matches(":focus-within") ||
        (matchMedia("(hover: hover)").matches && el.matches(":hover"))
      )
        return;
      move(el);
    }, delay);
    return () => clearInterval(timer);
  }, [paused, touching, delay]);
  return (
    <div
      role="region"
      aria-label={label}
      aria-roledescription="karusel"
      tabIndex={0}
      className="yora-rail"
      id={id}
      ref={rail}
      onTouchStart={() => setTouching(true)}
      onTouchEnd={() => setTouching(false)}
      onTouchCancel={() => setTouching(false)}
    >
      {children}
    </div>
  );
}
