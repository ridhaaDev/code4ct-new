import { Link } from "react-router-dom";

// Entries without a `to` have no page yet, so they are shown as plain text rather than dead links
const columns = [
  {
    title: "Company",
    items: [
      { label: "About us", to: "/about" },
      { label: "Contact us", to: "/contact" },
      { label: "Blog" },
      { label: "Testimonials" },
      { label: "Affiliate programme" },
    ],
  },
  {
    title: "Help and Support",
    items: [
      { label: "Help Centre" },
      { label: "Free sample templates" },
      { label: "Refund policy" },
      { label: "Report spam" },
    ],
  },
];

const socials = ["fa-facebook-f", "fa-twitter", "fa-pinterest-p", "fa-google-plus-g", "fa-linkedin-in"];

const headingClass = "text-xs font-semibold uppercase tracking-wider text-white";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 text-sm leading-relaxed text-slate-300">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.4fr_1fr_1fr] lg:gap-12 lg:px-8">
        <div>
          <Link to="/" aria-label="Code4CT home" className="text-2xl font-light tracking-[0.12em] text-primary">
            {"{"}CODE 4 CT{"}"}
          </Link>
          <p className="mt-4 max-w-xs text-slate-400">Join us and become a #FriendofCode4CT.</p>
        </div>

        <div>
          <h2 className={headingClass}>Contact</h2>
          <ul className="mt-4 space-y-3">
            <li className="flex gap-3">
              <i className="fas fa-map-marker-alt mt-1 w-4 shrink-0 text-center text-primary"></i>
              <span>
                Innovate South Africa, 403 Old Castle Brewery, 6 Beach Rd, Woodstock, Cape Town, 7915
              </span>
            </li>
            <li className="flex gap-3">
              <i className="fas fa-envelope mt-1 w-4 shrink-0 text-center text-primary"></i>
              <a href="mailto:info@code4ct.com" className="transition-colors hover:text-white">
                info@code4ct.com
              </a>
            </li>
            <li className="flex gap-3">
              <i className="fas fa-phone mt-1 w-4 shrink-0 text-center text-primary"></i>
              <a href="tel:+27216850991" className="transition-colors hover:text-white">
                021 685 0991
              </a>
            </li>
          </ul>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h2 className={headingClass}>{column.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {column.items.map(({ label, to }) => (
                <li key={label}>
                  {to ? (
                    <Link to={to} className="transition-colors hover:text-white">
                      {label}
                    </Link>
                  ) : (
                    label
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-4 px-4 py-6 text-slate-400 sm:flex-row sm:justify-between sm:pr-28 lg:pl-8">
          <p>&copy; 2018 Code4CT. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="mr-2">Follow us</span>
            {socials.map((icon) => (
              <span
                key={icon}
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-slate-300"
              >
                <i className={`fab ${icon} text-sm`}></i>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
