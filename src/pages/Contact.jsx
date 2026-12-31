import PageTitle from "../components/PageTitle.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

const labelClass = "block text-sm font-medium text-slate-700";
const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30";

const details = [
  { icon: "fas fa-envelope", label: "Email", value: "info@code4ct.com", href: "mailto:info@code4ct.com" },
  { icon: "fas fa-phone", label: "Phone", value: "021 685 0991", href: "tel:+27216850991" },
  {
    icon: "fas fa-map-marker-alt",
    label: "Address",
    value: (
      <>
        Innovate South Africa,
        <br />
        403 Old Castle Brewery, 6 Beach Rd,
        <br />
        Woodstock, Cape Town, 7915
      </>
    ),
  },
];

export default function Contact() {
  return (
    <>
      <PageTitle title="Contact us" />

      <div className="px-4 py-12 lg:px-[200px] lg:py-[60px]">
        <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <form onSubmit={(e) => e.preventDefault()}>
            <SectionHeading title="Send us a Message" />

            <div className="grid gap-5 sm:grid-cols-2">
              <label className={labelClass}>
                Your name
                <input type="text" name="name" autoComplete="name" className={inputClass} />
              </label>
              <label className={labelClass}>
                Your email
                <input type="email" name="email" autoComplete="email" className={inputClass} />
              </label>
              <label className={`${labelClass} sm:col-span-2`}>
                Phone number
                <input type="tel" name="phone" autoComplete="tel" className={inputClass} />
              </label>
              <label className={`${labelClass} sm:col-span-2`}>
                Your message
                <textarea name="message" rows="6" className={`${inputClass} resize-y`}></textarea>
              </label>
            </div>

            <button className="mt-6 w-full rounded-lg bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wider text-slate-900 transition-colors hover:bg-slate-900 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-auto">
              Send email
            </button>
          </form>

          <section>
            <SectionHeading title="Contact info" />

            <ul className="space-y-6">
              {details.map(({ icon, label, value, href }) => (
                <li key={label} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-[#b4574b]">
                    <i className={`${icon} text-sm`}></i>
                  </span>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</div>
                    {href ? (
                      <a href={href} className="mt-0.5 block text-slate-900 underline-offset-4 hover:underline">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 leading-relaxed text-slate-900">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <iframe
          title="Map"
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1655.321978657781!2d18.448715!3d-33.924562!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xe3d98aec2cc1ee1c!2sUrbantek!5e0!3m2!1sen!2sus!4v1529619648381"
          loading="lazy"
          className="mt-14 block h-[380px] w-full rounded-xl border border-slate-200"
          allowFullScreen
        ></iframe>
      </div>
    </>
  );
}
