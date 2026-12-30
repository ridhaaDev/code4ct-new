import { useEffect, useRef, useState } from "react";
import PageBanner from "../components/PageBanner.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import Team from "../components/Team.jsx";
import Subscribe from "../components/Subscribe.jsx";
import Companies from "../components/Companies.jsx";

const lorem =
  "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

const specifics = ["Our Vision", "Our Mission", "Our Help", "Our Supports"];

const impact = [
  { percent: 80, text: "Of our alumnae have gone on to further studies" },
  { percent: 74, text: "of our alumnae have gone on to pursue STEM-related studies" },
  { percent: 56, text: "of our alumnae are at university" },
  { percent: 24, text: "of our alumnae are in IT skills development programmes" },
];

const RADIUS = 30;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Circular progress bar that counts up to its percentage
function ProgressCircle({ percent, active }) {
  const [loaded, setLoaded] = useState(0);

  useEffect(() => {
    if (!active || loaded >= percent) return;
    const timer = setTimeout(() => setLoaded((n) => n + 1), 25);
    return () => clearTimeout(timer);
  }, [active, loaded, percent]);

  return (
    <svg width="70" height="70" viewBox="0 0 70 70" className="block mx-auto my-3">
      <circle
        cx="35"
        cy="35"
        r={RADIUS}
        fill="none"
        stroke="#e38f84"
        strokeWidth="10"
        strokeDasharray={`${(loaded / 100) * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
        transform="rotate(-90 35 35)"
      />
      <text x="35" y="38" textAnchor="middle" fontSize="10" fill="#fff">
        {loaded}%
      </text>
    </svg>
  );
}

function Impact() {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(0); // how many circles have started

  // Start the circles one after the other once the section is visible
  useEffect(() => {
    let timer;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.intersectionRatio > 0)) {
        observer.disconnect();
        setStarted(1);
        timer = setInterval(() => setStarted((n) => n + 1), 2500);
      }
    });
    observer.observe(sectionRef.current);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-black text-white text-center p-5 py-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-[200px]"
    >
      {impact.map((item, i) => (
        <div key={item.text}>
          <ProgressCircle percent={item.percent} active={i < started} />
          <p className="text-lg">{item.text}</p>
        </div>
      ))}
    </section>
  );
}

export default function About() {
  return (
    <>
      <PageBanner title="About us" />

      {/* Welcome */}
      <section className="p-4 py-10 md:grid md:grid-cols-2 md:gap-8 lg:px-[200px] lg:py-[50px]">
        <div className="space-y-4">
          <SectionHeading title="Welcome to Code4CT" />
          <p>
            {lorem} Ut enim ad minim veniam, quis nostrud exercitation ullamco
            laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure
            dolor in reprehenderit in voluptate velit esse cillum dolore eu
            fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
            proident, sunt in culpa qui officia deserunt mollit anim id est
            laborum.
          </p>
          <button className="bg-primary border border-primary rounded-md text-white text-lg px-4 py-2">
            Our Services
          </button>
        </div>
        <img
          src="images/aboutPreview.jpg"
          alt=""
          className="rounded-lg w-full md:w-4/5 mx-auto mt-6 md:mt-0 self-center"
        />
      </section>

      {/* Who we are */}
      <section className="p-4 py-10 md:grid md:grid-cols-2 md:gap-8 lg:px-[200px] lg:py-[50px]">
        <img src="images/aboutPreview.jpg" alt="" className="rounded-lg w-full mb-6 md:mb-0 self-start" />

        <div className="space-y-4">
          <SectionHeading title="Who We Are" />
          <p>
            {lorem} Ut enim ad minim veniam, quis nostrud exercitation ullamco
            laboris nisi ut aliquip ex ea commodo consequat.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {specifics.map((title) => (
              <div key={title}>
                <h3 className="text-primary font-bold text-lg">{title}</h3>
                <p>{lorem}</p>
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
