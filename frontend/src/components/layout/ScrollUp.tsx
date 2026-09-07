import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

const ScrollUp = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateScrollCompletion = () => {
      const currentProgress = window.scrollY;
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollHeight > 0) {
        setProgress(Number((currentProgress / scrollHeight).toFixed(2)) * 100);
      }

      if (currentProgress > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", updateScrollCompletion);
    return () => window.removeEventListener("scroll", updateScrollCompletion);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // UPDATED MATH FOR LARGER SIZE
  // Box size is 80px (h-20), center is 40
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <button
      onClick={handleScrollToTop}
      className={`fixed bottom-10 left-10 z-[60] flex h-20 w-20 items-center justify-center transition-all duration-500 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0 pointer-events-none"
      }`}
      aria-label="Scroll to top"
    >
      {/* The Progress Circle - Larger and Thicker */}
      <svg className="absolute h-full w-full -rotate-90" viewBox="0 0 80 80">
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke="currentColor"
          strokeWidth="6" // Thicker track
          fill="transparent"
          className="text-gold/10"
        />
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke="currentColor"
          strokeWidth="6" // Thicker progress
          fill="transparent"
          strokeDasharray={circumference}
          strokeLinecap="round" // Makes the edge of the progress line rounded/smooth
          style={{ strokeDashoffset: offset }}
          className="text-gold transition-all duration-200"
        />
      </svg>

      {/* The Arrow Icon - Scaled up to match */}
      <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold shadow-2xl transition-transform hover:scale-110 active:scale-90">
        <ChevronUp className="h-8 w-8" strokeWidth={2.5} />
      </div>
    </button>
  );
};

export default ScrollUp;
