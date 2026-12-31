import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../cart.js";

const courseLinks = [
  {
    to: "/courses",
    icon: "fas fa-code",
    title: "Our Courses",
    text: "Browse the programmes we offer",
  },
  {
    to: "/courses",
    icon: "far fa-list-alt",
    title: "Curriculum",
    text: "See what you will learn, module by module",
  },
];

const desktopLink = ({ isActive }) => `navLink ${isActive ? "navLink-active" : ""}`;
const mobileLink = ({ isActive }) => `mobileLink ${isActive ? "mobileLink-active" : ""}`;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const { pathname } = useLocation();
  const { count } = useCart();
  const onCourses = pathname.startsWith("/courses");

  // Close everything after navigating
  useEffect(() => {
    setMenuOpen(false);
    setCoursesOpen(false);
    setMobileCoursesOpen(false);
  }, [pathname]);

  // Deepen the shadow once the page has scrolled under the bar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the dropdown and the mobile menu
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setCoursesOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeIfFocusLeft = (e) => {
    if (!dropdownRef.current?.contains(e.relatedTarget)) setCoursesOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 h-[80px] bg-white border-b border-slate-200 transition-shadow duration-300 ${
        scrolled || menuOpen ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-4 px-4 lg:px-8">
        <Link to="/" className="shrink-0" aria-label="Code4CT home">
          <img src="images/code4ct-logo-1.jpg" alt="Code4CT" className="h-[44px] w-auto" />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          <NavLink to="/" end className={desktopLink}>Home</NavLink>
          <NavLink to="/about" className={desktopLink}>About</NavLink>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setCoursesOpen(true)}
            onMouseLeave={() => setCoursesOpen(false)}
            onBlur={closeIfFocusLeft}
          >
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={coursesOpen}
              onClick={() => setCoursesOpen(!coursesOpen)}
              className={`navLink ${onCourses ? "navLink-active" : ""}`}
            >
              Courses
              <i
                className={`fas fa-chevron-down ml-1.5 text-[10px] transition-transform duration-200 ${
                  coursesOpen ? "rotate-180" : ""
                }`}
              ></i>
            </button>

            {/* pt-3 keeps the pointer inside the hover area between button and panel */}
            <div
              className={`absolute left-1/2 top-full w-[300px] -translate-x-1/2 pt-3 transition duration-200 ease-out ${
                coursesOpen
                  ? "visible opacity-100 translate-y-0"
                  : "invisible opacity-0 -translate-y-1 pointer-events-none"
              }`}
            >
              <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                {courseLinks.map((item) => (
                  <Link
                    key={item.title}
                    to={item.to}
                    onClick={() => setCoursesOpen(false)}
                    className="group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:outline-none"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-[#b4574b] transition-colors group-hover:bg-primary group-hover:text-white">
                      <i className={`${item.icon} text-sm`}></i>
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-slate-900">{item.title}</span>
                      <span className="block text-[13px] leading-snug text-slate-500">{item.text}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <NavLink to="/portfolio" className={desktopLink}>Portfolio</NavLink>
          <NavLink to="/contact" className={desktopLink}>Contact</NavLink>
        </div>

        <div className="flex items-center gap-2">
        {/* Search (desktop) */}
        <div className="hidden lg:flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 transition focus-within:border-primary focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/25">
          <i className="fas fa-search text-sm text-slate-400"></i>
          <input
            type="search"
            placeholder="Search..."
            aria-label="Search"
            className="w-40 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none"
          />
        </div>

        {/* Cart: count comes from the cart saved in localStorage */}
        <NavLink
          to="/cart"
          aria-label={count ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart, empty"}
          className={({ isActive }) =>
            `relative flex h-11 w-11 items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
              isActive ? "bg-slate-100 text-slate-900" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`
          }
        >
          <i className="fas fa-shopping-cart text-lg"></i>
          {count > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold leading-none text-slate-900 ring-2 ring-white">
              {count > 99 ? "99+" : count}
            </span>
          )}
        </NavLink>

        {/* Hamburger */}
        <button
          id="menu-btn"
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          <span className={`hamburger ${menuOpen ? "open" : ""}`}>
            <span className="hamburger-top"></span>
            <span className="hamburger-middle"></span>
            <span className="hamburger-bottom"></span>
          </span>
        </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="menu"
        className={`md:hidden absolute inset-x-0 top-full max-h-[calc(100vh-80px)] overflow-y-auto border-t border-slate-200 bg-white shadow-lg ${
          menuOpen ? "block" : "hidden"
        }`}
      >
        <div className="flex flex-col gap-1 p-4">
          <div className="mb-2 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 focus-within:border-primary focus-within:bg-white">
            <i className="fas fa-search text-sm text-slate-400"></i>
            <input
              type="search"
              placeholder="Search..."
              aria-label="Search"
              className="w-full bg-transparent text-base text-slate-700 placeholder:text-slate-400 outline-none"
            />
          </div>

          <NavLink to="/" end className={mobileLink}>Home</NavLink>
          <NavLink to="/about" className={mobileLink}>About</NavLink>

          <button
            type="button"
            aria-expanded={mobileCoursesOpen}
            onClick={() => setMobileCoursesOpen(!mobileCoursesOpen)}
            className={`mobileLink flex w-full items-center justify-between ${onCourses ? "mobileLink-active" : ""}`}
          >
            Courses
            <i
              className={`fas fa-chevron-down text-xs text-slate-400 transition-transform duration-200 ${
                mobileCoursesOpen ? "rotate-180" : ""
              }`}
            ></i>
          </button>
          {mobileCoursesOpen && (
            <div className="ml-4 flex flex-col gap-1 border-l-2 border-primary/40 pl-2">
              {courseLinks.map((item) => (
                <Link
                  key={item.title}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="mobileLink font-normal"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          )}

          <NavLink to="/portfolio" className={mobileLink}>Portfolio</NavLink>
          <NavLink to="/contact" className={mobileLink}>Contact</NavLink>
        </div>
      </div>
    </nav>
  );
}
