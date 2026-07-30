import { useEffect, useState } from "react";

function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-72 h-72 rounded-full pointer-events-none z-50"
      style={{
        transform: `translate(${position.x - 150}px, ${
          position.y - 150
        }px)`,
        background:
          "radial-gradient(circle, rgba(34,211,238,0.18), transparent 70%)",
        filter: "blur(40px)",
      }}
    />
  );
}

export default CursorGlow;