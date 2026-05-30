import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const coreRef = useRef(null);
  const ringRef = useRef(null);

  const [isHovering, setIsHovering] = useState(false);
  const hoverRef = useRef(false);
  const frameRef = useRef(null);
  const targetPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updateCursor = () => {
      const { x, y } = targetPos.current;

      [cursorRef, coreRef, ringRef].forEach((ref) => {
        if (ref.current) {
          ref.current.style.left = `${x}px`;
          ref.current.style.top = `${y}px`;
        }
      });

      frameRef.current = null;
    };

    const moveCursor = (e) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;

      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(updateCursor);
      }

      const target = e.target;
      const clickable =
        target.closest("button, a, [role='button']") ||
        target.tagName.toLowerCase() === "button" ||
        target.tagName.toLowerCase() === "a";

      if (clickable !== hoverRef.current) {
        hoverRef.current = clickable;
        setIsHovering(Boolean(clickable));
      }
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor, { passive: true });
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <>
      <style>{`
        /* Hide default cursor on most of the page */
        body, a, button, select, [role="button"] {
          cursor: none !important;
        }

        /* EXCEPTION: Allow the default "I-beam" text cursor on inputs and textareas.
           This is crucial so users can easily select and edit text! */
        input, textarea {
          cursor: text !important;
        }
      `}</style>

      {/* OUTER GLOW - Boosted z-index to 999997 */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-[999997]"
        style={{
          left: 0,
          top: 0,
          transform: "translate(-50%, -50%)",
          width: isHovering ? "45px" : "28px",
          height: isHovering ? "45px" : "28px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(212,175,55,0.95) 0%, rgba(212,175,55,0.35) 40%, transparent 80%)",
          boxShadow: isHovering
            ? `
              0 0 15px #d4af37,
              0 0 35px #d4af37,
              0 0 70px #d4af37,
              0 0 120px rgba(212,175,55,0.8)
            `
            : `
              0 0 10px #d4af37,
              0 0 25px #d4af37,
              0 0 50px rgba(212,175,55,0.7)
            `,
          transition: "width 0.2s ease-out, height 0.2s ease-out, box-shadow 0.2s ease-out",
        }}
      />

      {/* CORE DOT - Boosted z-index to 999999 (Absolute Top) */}
      <div
        ref={coreRef}
        className="fixed rounded-full pointer-events-none z-[999999]"
        style={{
          left: 0,
          top: 0,
          transform: "translate(-50%, -50%)",
          width: isHovering ? "12px" : "8px",
          height: isHovering ? "12px" : "8px",
          background: "#FFD700",
          boxShadow: `
            0 0 10px #FFD700,
            0 0 20px #FFD700,
            0 0 35px #FFD700,
            0 0 60px #d4af37
          `,
          transition: "width 0.2s ease-out, height 0.2s ease-out",
        }}
      />

      {/* EXPANDING RING - Boosted z-index to 999998 */}
      <div
        ref={ringRef}
        className="fixed rounded-full pointer-events-none z-[999998]"
        style={{
          left: 0,
          top: 0,
          transform: "translate(-50%, -50%)",
          width: isHovering ? "70px" : "40px",
          height: isHovering ? "70px" : "40px",
          border: "1px solid rgba(212,175,55,0.5)",
          boxShadow: "0 0 20px rgba(212,175,55,0.7)",
          opacity: isHovering ? 1 : 0.4,
          transition: "width 0.3s ease-out, height 0.3s ease-out, opacity 0.3s ease-out",
        }}
      />
    </>
  );
}