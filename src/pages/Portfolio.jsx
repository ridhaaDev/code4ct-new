import { useEffect, useState } from "react";
import PageTitle from "../components/PageTitle.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import Companies from "../components/Companies.jsx";

const images = [
  "images/portfolio1(2).JPG",
  "images/portfolio2.jpeg",
  "images/portfolio3.JPG",
  "images/portfolio4.JPG",
  "images/portfolio5.JPG",
  "images/portfolio6.JPG",
  "images/portfolio7.JPG",
  "images/portfolio8.JPG",
  "images/portfolio9.JPG",
  "images/portfolio10.JPG",
  "images/portfolio11.jpg",
  "images/portfolio12.jpg",
];

// Full screen view of one gallery image
function Lightbox({ index, onClose, onMove }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onMove(-1);
      if (e.key === "ArrowRight") onMove(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onMove]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4"
    >
      <button aria-label="Close" onClick={onClose} className="absolute top-4 right-5 text-white text-3xl">
        <i className="fas fa-times"></i>
      </button>
      <button
        aria-label="Previous image"
        onClick={(e) => { e.stopPropagation(); onMove(-1); }}
        className="absolute left-4 text-white text-4xl p-2"
      >
        <i className="fas fa-chevron-left"></i>
      </button>
      <figure onClick={(e) => e.stopPropagation()} className="bg-white p-2 rounded-lg">
        <img src={images[index]} alt="" className="max-h-[80vh] max-w-[80vw] rounded-md" />
        <figcaption className="text-center text-sm pt-2">
          {index + 1}/{images.length}
        </figcaption>
      </figure>
      <button
        aria-label="Next image"
        onClick={(e) => { e.stopPropagation(); onMove(1); }}
        className="absolute right-4 text-white text-4xl p-2"
      >
        <i className="fas fa-chevron-right"></i>
      </button>
    </div>
  );
}

export default function Portfolio() {
  const [open, setOpen] = useState(null);

  const move = (change) =>
    setOpen((i) => (i + change + images.length) % images.length);

  return (
    <>
      <PageTitle title="Portfolio" />

      {/* Portfolio heading */}
      <section className="p-4 pt-12 space-y-4 lg:px-[200px]">
        <SectionHeading title="Our Awesome Portfolio" center />
        <p className="mx-auto max-w-prose text-center text-lg">
          A look at Code4CT in action: learners building their first websites,
          working through design challenges in teams and meeting people from
          the tech industry.
        </p>
      </section>

      {/* Portfolio images gallery */}
      <section className="p-4 py-12 grid gap-2 sm:grid-cols-2 lg:grid-cols-4 lg:px-[200px]">
        {images.map((src, i) => (
          <button key={src} onClick={() => setOpen(i)} aria-label={`Open image ${i + 1}`}>
            <img
              src={src}
              alt=""
              className="rounded-lg w-full h-full object-cover hover:brightness-75 transition duration-300"
            />
          </button>
        ))}
      </section>

      {open !== null && (
        <Lightbox index={open} onClose={() => setOpen(null)} onMove={move} />
      )}

      <Companies />
    </>
  );
}
