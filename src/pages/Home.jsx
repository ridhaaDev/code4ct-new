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
  const [slide, setSlide] = useState(0);

  // Slideshow behind the header
  useEffect(() => {
    slides.forEach((src) => (new Image().src = src));
    const timer = setInterval(() => setSlide((s) => (s + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* header section */}
      <section
        id="header"
        style={{ backgroundImage: `url("${slides[slide]}")` }}
        className="z-10 w-full text-white bg-cover bg-center bg-no-repeat transition-[background-image] duration-1000 min-h-[50vh] xl:min-h-[90vh] p-10 xl:px-[400px] xl:py-[200px]"
      >
        {/* Overlay */}
        <div className="bg-black/50 p-10 text-center space-y-3">
          <h2 className="text-4xl md:text-6xl font-bold">Code for Cape Town</h2>
          <p>
            We want to see young women empowered to leverage technology for
            social innovation, so that there is greater diversity in the African
            tech industry. We want high school girls to have an enabling
            environment to imagine
          </p>
          <div className="flex flex-wrap justify-center gap-5">
            <Link
              to="/about"
              className="bg-primary border-2 border-primary rounded-md text-white text-lg px-4 py-2 hover:bg-transparent hover:border-white"
            >
              READ MORE
            </Link>
            <Link
              to="/courses"
              className="bg-primary border-2 border-primary rounded-md text-white text-lg px-4 py-2 hover:bg-transparent hover:border-white"
            >
              START CODING
            </Link>
          </div>
        </div>
      </section>

      {/* Slider buttons */}
      <div className="flex justify-center gap-8 my-5">
        {slides.map((src, i) => (
          <button
            key={src}
            aria-label={`Show slide ${i + 1}`}
            onClick={() => setSlide(i)}
            className={`w-[15px] h-[15px] rounded-full ${i === slide ? "bg-primary" : "bg-[#ccc]"}`}
          ></button>
        ))}
      </div>

      <section id="who-we-are" className="p-3 w-full block lg:px-[200px] lg:py-[100px]">
        {/* Text and Images */}
        <div className="block lg:flex">
          <div className="w-full lg:w-1/2 space-y-4">
            <SectionHeading title="Who we are?" />
            <p className="font-bold">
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
              className="inline-block border border-slate-400 py-1 px-4 rounded-lg text-slate-400"
            >
              Read More
            </Link>
          </div>
          <div className="mt-10 space-y-3 lg:space-y-0 lg:w-1/2 lg:grid lg:grid-cols-2 lg:gap-4 lg:p-10 lg:mt-1">
            <img src="images/aboutPreview.jpg" alt="" className="rounded-lg" />
            <img src="images/aboutPreview.jpg" alt="" className="rounded-lg" />
            <img src="images/aboutPreview.jpg" alt="" className="rounded-lg" />
            <img src="images/aboutPreview.jpg" alt="" className="rounded-lg" />
          </div>
        </div>
      </section>

      <section
        id="skills-learning"
        className="w-full text-center flex flex-col bg-black text-white p-4 lg:px-[200px] lg:py-[100px] lg:flex-row"
      >
        {skills.map((skill) => (
          <div key={skill.title} className="lg:flex-1">
            <img src={skill.img} alt="" className="max-w-[150px] mx-auto" />
            <h3 className="font-bold mt-2">{skill.title}</h3>
            <p className="p-1">{skill.text}</p>
          </div>
        ))}
      </section>

      {/* Our awesome portfolio */}
      <section id="our-awesome-portfolio" className="p-4 lg:px-[200px] lg:py-[100px]">
        <div>
          <SectionHeading title="Our awesome portfolio" />

          <p className="py-2">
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
