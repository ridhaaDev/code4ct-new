import { useEffect, useRef, useState } from "react";
import PageTitle from "../components/PageTitle.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import Team from "../components/Team.jsx";
import Subscribe from "../components/Subscribe.jsx";
import Companies from "../components/Companies.jsx";

const specifics = [
  {
    title: "Our Vision",
    text: "Young women empowered to use technology for social innovation, and a more diverse African tech industry because of it.",
  },
  {
    title: "Our Mission",
    text: "To give high school girls the coding, design and professional skills, and the confidence, to imagine a future for themselves in tech.",
  },
  {
    title: "Our Help",
    text: "Hands-on courses, career guidance and introductions to companies, study institutions and bursary programmes.",
  },
  {
    title: "Our Supports",
    text: "Partner companies, mentors and volunteers from the tech industry who open their doors and share their experience with our learners.",
  },
];

const impact = [
  { percent: 80, text: "of our alumnae have gone on to further studies" },
  { percent: 74, text: "of our alumnae have gone on to pursue STEM-related studies" },
  { percent: 56, text: "of our alumnae are at university" },
  { percent: 24, text: "of our alumnae are in IT skills development programmes" },
];

const SIZE = 120;
const STROKE = 9;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Ring that fills to `value` percent. The arc uses the exact fractional value so it
// sweeps smoothly; only the number in the middle is rounded.
function ProgressCircle({ value }) {
  return (
    <div className="relative mx-auto mb-4" style={{ width: SIZE, height: SIZE }}>
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="block -rotate-90" aria-hidden="true">
        <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth={STROKE} />
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="#e38f84"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - value / 100)}
          opacity={value > 0 ? 1 : 0}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold tabular-nums">
        {Math.round(value)}%
      </span>
    </div>
  );
}

const FILL_MS = 1800;

function Impact() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0); // 0 to 1, shared by every circle

  // Once the section is properly in view, fill all the circles together so they
  // start and finish at the same moment whatever their percentage
  useEffect(() => {
    let frame;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setProgress(1);
          return;
        }

        const startedAt = performance.now();
        const tick = (now) => {
          const t = Math.min((now - startedAt) / FILL_MS, 1);
          setProgress(1 - Math.pow(1 - t, 3)); // ease out
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );
    observer.observe(sectionRef.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-black text-white text-center px-5 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:px-[200px]"
    >
      {impact.map((item) => (
        <div key={item.text}>
          <ProgressCircle value={item.percent * progress} />
          <p className="mx-auto max-w-[15rem] leading-snug text-white/80">{item.text}</p>
        </div>
      ))}
    </section>
  );
}

export default function About() {
  return (
    <>
      <PageTitle title="About us" />

      {/* Welcome */}
      <section className="p-4 py-10 md:grid md:grid-cols-2 md:gap-8 lg:px-[200px] lg:py-[50px]">
        <div className="space-y-4">
          <SectionHeading title="Welcome to Code4CT" />
          <p>
            Code for Cape Town (Code4CT) introduces high school girls to web
            development and to the opportunities waiting for them in the tech
            sector. Our learners build real websites, work in teams on problems
            they care about and meet people who work with technology every day.
            Along the way they pick up the communication, problem-solving and
            professional skills that matter in any career, whether or not they
            go on to become developers.
          </p>
          <button className="rounded-lg bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wider text-slate-900 transition-colors hover:bg-slate-900 hover:text-white">
            Our Services
          </button>
        </div>
        <img
          src="images/portfolio10.JPG"
          alt="A smiling student looking up from her laptop"
          className="rounded-lg w-full md:w-4/5 aspect-[3/2] object-cover object-[center_30%] mx-auto mt-6 md:mt-0 self-center"
        />
      </section>

      {/* Who we are */}
      <section className="p-4 py-10 md:grid md:grid-cols-2 md:gap-8 lg:px-[200px] lg:py-[50px]">
        <img
          src="images/portfolio2.JPG"
          alt="Overhead view of learners working on laptops at a shared desk"
          className="rounded-lg w-full aspect-[3/2] object-cover mb-6 md:mb-0 self-start"
        />

        <div className="space-y-4">
          <SectionHeading title="Who We Are" />
          <p>
            We are a Cape Town team of educators, developers and mentors who
            believe that more young women should be shaping the technology
            around them, not only using it.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {specifics.map(({ title, text }) => (
              <div key={title}>
                <h3 className="text-lg font-semibold text-[#b4574b]">{title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Team />
      <Impact />
      <Subscribe />
      <Companies />
    </>
  );
}
