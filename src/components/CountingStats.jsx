import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "Cups of coffee", start: 2500, end: "3000+" },
  { label: "Number of girls", start: 280, end: "780+" },
  { label: "Projects completed", start: 2680, end: "3120+" },
  { label: "Hours of coding", start: 8265, end: "8765+" },
];

const STEPS = 500;

export default function CountingStats() {
  const sectionRef = useRef(null);
  const [step, setStep] = useState(null); // null until the section is seen

  // Trigger counting once the section scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.intersectionRatio > 0)) {
        setStep(0);
        observer.disconnect();
      }
    });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (step === null || step >= STEPS) return;
    const timer = setTimeout(() => setStep((s) => Math.min(s + 2, STEPS)), 4);
    return () => clearTimeout(timer);
  }, [step]);

  const value = (stat) => {
    if (step === null) return 0;
    return step >= STEPS ? stat.end : stat.start + step;
  };

  return (
    <section
      id="counting-stats"
      ref={sectionRef}
      className="w-full bg-black text-white flex flex-wrap justify-between gap-x-12 gap-y-8 py-12 px-12 lg:px-72"
    >
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-y-2">
          <div className="h-1 w-14 bg-primary"></div>
          <div className="text-3xl font-bold tabular-nums">{value(stat)}</div>
          <div className="text-sm text-white/75">{stat.label}</div>
        </div>
      ))}
    </section>
  );
}
