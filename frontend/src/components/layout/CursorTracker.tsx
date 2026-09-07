import { useEffect, useState } from "react";

const CursorTracker = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Check if the cursor is over a clickable element
      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).cursor === "pointer" ||
          target.tagName === "BUTTON" ||
          target.tagName === "A",
      );
    };

    window.addEventListener("mousemove", mouseMove);
    return () => window.removeEventListener("mousemove", mouseMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden lg:block"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
    >
      {/* The Dot */}
      <div className="h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />

      {/* The Outer Ring */}
      <div
        className={`absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/50 transition-all duration-300 ease-out ${
          isPointer ? "scale-150 bg-gold/10 border-gold" : "scale-100"
        }`}
      />
    </div>
  );
};

export default CursorTracker;
