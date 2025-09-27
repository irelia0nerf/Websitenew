import { useEffect, useRef, useState } from 'react';

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * A custom hook to animate a number counting up when it becomes visible.
 * @param end The final number to count up to.
 * @param duration The duration of the animation in milliseconds.
 * @param start The number to start counting from.
 * @returns A ref to attach to the element and the current state of the number.
 */
const useCountUp = (
  end: number,
  duration: number = 2500,
  start: number = 0
) => {
  const [count, setCount] = useState(start);
  const ref = useRef<HTMLSpanElement>(null);
  const animationFrameId = useRef<number>();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let startTime: number | null = null;

          const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);
            const easedProgress = easeOutExpo(percentage);

            const currentCount = start + (end - start) * easedProgress;
            setCount(currentCount);

            if (progress < duration) {
              animationFrameId.current = requestAnimationFrame(animate);
            } else {
              setCount(end); // Ensure it ends exactly on the target value
            }
          };

          animationFrameId.current = requestAnimationFrame(animate);
          observer.unobserve(element); // Animate only once
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [end, duration, start]);

  return { ref, count };
};

export default useCountUp;
