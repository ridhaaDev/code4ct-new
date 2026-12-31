// The logo files are small PNGs of different sizes and crops, so each is shown at a
// height that keeps it at no more than about half its pixel size (sharp on retina
// screens) and makes the logos look roughly the same size as each other.
const logos = [
  { name: "Deloitte Digital" },
  { name: "Amazon Web Services", height: 44 },
  { name: "CSG International" },
  { name: "The DG Murray Trust", height: 64 },
  { name: "Openbox" },
  { name: "Capitec Bank", height: 64 },
  { name: "Google", height: 64 },
  { name: "Automattic" },
  { name: "United States Department of State" },
  { name: "Lwandle Marine Environmental Services" },
  { name: "TNS" },
  { name: "Saratoga" },
  { name: "Takealot" },
  { name: "Mobenzi" },
  { name: "WhereIsMyTransport" },
  { name: "Institute of International Education WeTech" },
].map((logo, i) => ({ height: 110, ...logo, src: `images/carousel${i + 1}.png` }));

// One run of the logos. The strip holds two, and slides left by exactly one run, so it loops with no jump.
function Run({ hidden = false }) {
  return (
    <ul aria-hidden={hidden || undefined} className={`flex shrink-0 items-center ${hidden ? "motion-reduce:hidden" : "motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center"}`}>
      {logos.map(({ name, src, height }) => (
        <li key={src} className="flex h-[120px] shrink-0 items-center px-7">
          {/* The files have a black background baked in; screen blending drops it out */}
          <img src={src} alt={hidden ? "" : name} style={{ height }} className="w-auto mix-blend-screen" loading="lazy" />
        </li>
      ))}
    </ul>
  );
}

// Continuously scrolling strip of the companies that support Code4CT
export default function Companies() {
  return (
    <section aria-label="Companies that support Code4CT" className="w-full bg-slate-900 py-4">
      <div className="logo-strip group mx-auto max-w-[1280px] overflow-hidden motion-reduce:overflow-visible">
        <div className="logo-strip-track flex w-max group-hover:[animation-play-state:paused] motion-reduce:w-auto">
          <Run />
          <Run hidden />
        </div>
      </div>
    </section>
  );
}
