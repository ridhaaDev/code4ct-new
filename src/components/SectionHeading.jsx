// Heading with the red and grey underline used across the site
export default function SectionHeading({ title, center = false }) {
  return (
    <div className={center ? "text-center" : ""}>
      <h1 className="text-2xl font-bold">{title}</h1>

      <div className={`h-[5px] w-[200px] flex ${center ? "mx-auto justify-center bg-slate-500" : ""}`}>
        <div className="bg-red-600 w-[20%] h-[100%]"></div>
        {!center && <div className="bg-slate-500 w-[80%] h-[100%]"></div>}
      </div>
    </div>
  );
}
