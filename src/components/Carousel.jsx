import { useRef } from "react";
import { ArrowIcon } from "./Icons.jsx";

export default function Carousel({ children }) {
  const trackRef = useRef(null);
  const scrollBy = (dir) => {
    const el = trackRef.current;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
  };
  return (
    <div className="carousel">
      <button className="carousel-btn prev" onClick={() => scrollBy(-1)} aria-label="Previous">
        <ArrowIcon style={{ transform: "rotate(180deg)" }} />
      </button>
      <div className="carousel-track" ref={trackRef}>{children}</div>
      <button className="carousel-btn next" onClick={() => scrollBy(1)} aria-label="Next">
        <ArrowIcon />
      </button>
    </div>
  );
}
