import { useEffect, useRef } from "react";
import Glide from "@glidejs/glide";

const logos = Array.from({ length: 16 }, (_, i) => `images/carousel${i + 1}.png`);

// Carousel of the companies that support Code4CT
export default function Companies() {
  const glideRef = useRef(null);

  useEffect(() => {
    const glide = new Glide(glideRef.current, {
      type: "carousel",
      perView: 5,
      gap: 50,
      autoplay: 2000,
      animationDuration: 1000,
      hoverpause: false,
      breakpoints: {
        976: { perView: 3 },
        480: { perView: 2 },
      },
    });
    glide.mount();
    return () => glide.destroy();
  }, []);

  return (
    <section className="w-full bg-black py-3">
      <div ref={glideRef} className="glide w-[90%] lg:w-[70%] mx-auto">
        <div className="glide__track" data-glide-el="track">
          <ul className="glide__slides">
            {logos.map((logo) => (
              <li key={logo} className="glide__slide">
                <img src={logo} alt="" className="h-[180px] w-full object-contain rounded-md" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
