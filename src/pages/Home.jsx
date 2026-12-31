import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import Team from "../components/Team.jsx";
import CountingStats from "../components/CountingStats.jsx";
import Subscribe from "../components/Subscribe.jsx";
import Companies from "../components/Companies.jsx";

const slides = [
  "images/Code4CT-homepage.jpg",
  "images/Code-Camp-2015-Girls-STEM.jpg",
  "images/background-image2.png",
];

const whoWeAreImages = [
  { src: "images/aboutPreview.jpg", alt: "Code4CT participants smiling beside a light aircraft on an outing" },
  { src: "images/portfolio6.JPG", alt: "Three girls working together at a row of laptops" },
  { src: "images/portfolio11.jpg", alt: "Students coding on laptops around a shared table" },
  { src: "images/portfolio12.jpg", alt: "A group lying on the floor planning on paper next to a laptop" },
];

const skills = [
  {
    img: "images/computerImage.png",
    title: "Coding",
    text: "Learn how to build your own websites using HTML, CSS, JavaScript & JQuery. Go on to explore exciting modules from game development to user experience design.",
  },
  {
    img: "images/volumeImage.png",
    title: "Communication",
    text: "Learn how to pitch ideas, represent yourself online, communicate professionally and work with online collaboration tools.",
  },
  {
    img: "images/toolsImage.png",
    title: "Problem Solving",
    text: "Apply your coding skills to issues you are interested in. You will learn how to tackle complex problems using the design thinking process.",
  },
  {
    img: "images/certificateImage.png",
    title: "Career Guidance",
    text: "Explore future options by meeting different companies doing exciting things with technology. We offer career testing and connect you to our network of study institutions and bursary programs.",
  },
];

export default function Home() {
  // current slide, the one it replaced, and which way to travel (1 = from the right)
  const [{ slide, prev, dir }, setHero] = useState({ slide: 0, prev: null, dir: 1 });

  const goTo = (next) =>
    setHero((h) => (next === h.slide ? h : { slide: next, prev: h.slide, dir: next > h.slide ? 1 : -1 }));

  // Slideshow behind the header
  useEffect(() => {
    slides.forEach((src) => (new Image().src = src));
  }, []);

  // Auto-advance, always sliding in from the right; restarts whenever the slide changes
  useEffect(() => {
    const timer = setTimeout(
      () => setHero((h) => ({ slide: (h.slide + 1) % slides.length, prev: h.slide, dir: 1 })),
      5000
    );
    return () => clearTimeout(timer);
  }, [slide]);

  return (
    <>
      {/* header section */}
      <section
        id="header"
        className="relative z-10 flex w-full items-center justify-center overflow-hidden bg-black text-white min-h-[60vh] xl:min-h-[85vh] px-6 py-20"
      >
        {/* Sliding background images */}
        {slides.map((src, i) => {
          let state = "invisible";
          if (i === slide) state = prev === null ? "" : dir === 1 ? "hero-in-right" : "hero-in-left";
          else if (i === prev) state = dir === 1 ? "hero-out-left" : "hero-out-right";
          return (
            <div
              key={src}
              aria-hidden="true"
              style={{ backgroundImage: `url("${src}")` }}
              className={`absolute inset-0 bg-cover bg-center bg-no-repeat ${state}`}
            ></div>
          );
        })}

        {/* Scrim: darkens the whole photo evenly instead of a box, a little heavier towards the bottom */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-slate-950/55 to-slate-950/80"></div>

        <div className="relative max-w-3xl text-center [text-shadow:0_1px_12px_rgb(0_0_0_/_0.35)]">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Code for Cape Town</h2>
          <div aria-hidden="true" className="mx-auto mt-5 h-1 w-16 rounded-full bg-primary"></div>
          <p className="mx-auto mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-white/90">
            We want to see young women empowered to leverage technology for
            social innovation, so that there is greater diversity in the African
            tech industry. We want high school girls to have an enabling
            environment to imagine
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 [text-shadow:none]">
            <Link
              to="/courses"
              className="rounded-lg border-2 border-primary bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wider text-slate-900 transition-colors hover:border-white hover:bg-white"
            >
              Start coding
            </Link>
            <Link
              to="/about"
              className="rounded-lg border-2 border-white/70 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-slate-900"
            >
              Read more
            </Link>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2">
          {slides.map((src, i) => (
            <button
              key={src}
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === slide}
              onClick={() => goTo(i)}
              className="group flex h-6 items-center px-1"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-500 ${
                  i === slide ? "w-8 bg-white" : "w-3 bg-white/50 group-hover:bg-white/80"
                }`}
              ></span>
            </button>
          ))}
        </div>
      </section>

      <section id="who-we-are" className="p-3 w-full block lg:px-[200px] lg:py-[100px]">
        {/* Text and Images */}
        <div className="block lg:flex">
          <div className="w-full lg:w-1/2 space-y-4">
            <SectionHeading title="Who we are?" />
            <p className="text-lg font-semibold leading-snug text-slate-900">
              Code for Cape Town (Code4CT) is a programme that introduces young
              girls to basic web building skills and exposes them to
              opportunities in the Information and Communication Technologies
              (ICT) sector.
            </p>
            <p>
              Participants are trained in web development, design principles, as
              well as courses in professional development. Code4CT aims to
              inspire a generation of young girls who are well-prepared with a
              toolkit of technical and soft skills in order to achieve high
              impact in the workplace.
            </p>
            <p>
              These are skills that everyone should have. Even if you have no
              intention of becoming a professional coder, you will benefit from
              knowing how to think in this way in this increasingly computerized
              economy. A growing number of permanent job positions that use
              information technology to deliver a product or a service are
              becoming available in the local economy. It is estimated that
              nearly 75000 such jobs will come online in South Africa within the
              next five years.
            </p>
            <Link
              to="/about"
              className="inline-block rounded-lg border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-900 hover:text-slate-900"
            >
              Read More
            </Link>
          </div>
          <div className="mt-10 space-y-3 lg:space-y-0 lg:w-1/2 lg:grid lg:grid-cols-2 lg:content-center lg:gap-4 lg:p-10 lg:mt-1">
            {whoWeAreImages.map(({ src, alt }) => (
              <img
                key={src}
                src={src}
                alt={alt}
                loading="lazy"
                className="rounded-lg w-full aspect-[3/2] object-cover"
              />
            ))}
          </div>
        </div>
      </section>

      <section
        id="skills-learning"
        className="w-full bg-black px-4 py-16 text-center text-white grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-[200px] lg:py-[100px]"
      >
        {skills.map((skill) => (
          <div key={skill.title}>
            {/* Same-height box so the four titles line up whatever the icon's shape */}
            <div className="flex h-[120px] items-center justify-center">
              <img src={skill.img} alt="" className="max-h-full max-w-[120px]" />
            </div>
            <h3 className="mt-5 text-lg font-semibold">{skill.title}</h3>
            <p className="mx-auto mt-2 max-w-[18rem] text-sm leading-relaxed text-white/75">{skill.text}</p>
          </div>
        ))}
      </section>

      {/* Our awesome portfolio */}
      <section id="our-awesome-portfolio" className="p-4 lg:px-[200px] lg:py-[100px]">
        <div>
          <SectionHeading title="Our awesome portfolio" />

          <p className="max-w-prose pb-6">
            Over the past 3 years, Code for Cape Town has reached over 600 young
            women with coding and social innovation. Not only have they been
            exposed to coding but they have also done careers and life skills
            courses, design thinking workshops and social innovation projects to
            address local challenges.
          </p>

          {/* Images container */}
          <div className="lg:grid lg:grid-cols-2 lg:gap-2">
            {/* four images */}
            <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-2 lg:space-y-0">
              <img src="images/portfolio9.JPG" alt="" className="rounded-lg" />
              <img src="images/portfolio8.JPG" alt="" className="rounded-lg" />
              <img src="images/portfolio3.JPG" alt="" className="rounded-lg" />
              <img src="images/portfolio4.JPG" alt="" className="rounded-lg" />
            </div>

            {/* one image */}
            <div className="mt-3 lg:mt-0">
              <img src="images/portfolio5.JPG" alt="" className="rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      <Team />
      <CountingStats />
      <Subscribe />
      <Companies />
    </>
  );
}
