// Heading with the red and grey underline used across the site.
// The bottom margin is the gap to whatever follows, so every section gets the same spacing.
export default function SectionHeading({ title, center = false }) {
  return (
    <div className={`mb-6 ${center ? "text-center" : ""}`}>
      <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 md:text-3xl">{title}</h2>

      <div
        aria-hidden="true"
        className={`mt-3 flex h-1.5 w-[200px] overflow-hidden rounded-full bg-slate-400 ${
          center ? "mx-auto justify-center" : ""
        }`}
      >
        <div className="h-full w-[20%] rounded-full bg-red-600"></div>
      </div>
    </div>
  );
}
