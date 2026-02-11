import { useEffect, useState } from "react";

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [trailPos, setTrailPos] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId: number;

    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };

    const smoothTrail = () => {
      setTrailPos((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.15,
        y: prev.y + (pos.y - prev.y) * 0.15,
      }));
      rafId = requestAnimationFrame(smoothTrail);
    };

    const addHoverListeners = () => {
      document.querySelectorAll("a, button, [data-hover]").forEach((el) => {
        el.addEventListener("mouseenter", () => setHovering(true));
        el.addEventListener("mouseleave", () => setHovering(false));
      });
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", () => setVisible(false));
    addHoverListeners();
    rafId = requestAnimationFrame(smoothTrail);

    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [pos.x, pos.y]);

  if (!visible) return null;

  return (
    <>
      <div
        className={`custom-cursor ${hovering ? "hovering" : ""}`}
        style={{ left: pos.x, top: pos.y }}
      />
      <div
        className="pointer-events-none fixed rounded-full z-[9998]"
        style={{
          left: trailPos.x,
          top: trailPos.y,
          width: 8,
          height: 8,
          background: "hsl(36 80% 55% / 0.3)",
          transform: "translate(-50%, -50%)",
          transition: "width 0.3s, height 0.3s",
        }}
      />
    </>
  );
};

export default CustomCursor;
