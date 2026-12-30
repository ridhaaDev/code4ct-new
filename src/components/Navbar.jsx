import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu after navigating
  useEffect(() => {
    setMenuOpen(false);
    setCoursesOpen(false);
  }, [pathname]);

  return (
    <nav className="flex bg-white justify-between fixed w-full h-[80px] drop-shadow-md z-50">
      <Link to="/" className="self-center shrink-0">
        <img
          src="images/code4ct-logo-1.jpg"
          alt="Code4CT"
          className="h-[60px] inline-block self-center mx-3"
        />
      </Link>

      <div className="hidden h-[80px] md:flex leading-[5rem] space-x-5">
        <Link to="/" className="navLink">Home</Link>
        <Link to="/about" className="navLink">About</Link>
        <div className="relative group">
          <button className="navLink dropbtn">
            Courses<i className="fa fa-caret-down ml-1"></i>
          </button>
          <div className="hidden group-hover:block group-focus-within:block absolute left-0 top-[80px] min-w-[160px] bg-white shadow-lg leading-normal">
            <Link to="/courses" className="navLink py-3">Our Courses</Link>
            <Link to="/courses" className="navLink py-3">Curriculum</Link>
          </div>
        </div>
        <Link to="/portfolio" className="navLink">Portfolio</Link>
        <Link to="/contact" className="navLink">Contact</Link>
      </div>

      {/* Hamburger */}
      <button
        id="menu-btn"
        aria-label="Menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
        className={`flex self-center ml-auto mr-5 hamburger md:hidden focus:outline-none ${menuOpen ? "open" : ""}`}
      >
        <span className="hamburger-top"></span>
        <span className="hamburger-middle"></span>
        <span className="hamburger-bottom"></span>
      </button>

      {/* Mobile Menu */}
      <div className="md:hidden">
        <div
          id="menu"
          className={`absolute top-0 flex-col items-center ${menuOpen ? "flex" : "hidden"} self-end py-8 mt-[6em] space-y-6 font-bold bg-white sm:w-auto sm:self-center left-6 right-6 drop-shadow-md`}
        >
          <Link to="/" className="navLink">Home</Link>
          <Link to="/about" className="navLink">About</Link>
          <div className="text-center">
            <button className="navLink dropbtn font-bold" onClick={() => setCoursesOpen(!coursesOpen)}>
              Courses<i className="fa fa-caret-down ml-1"></i>
            </button>
            <div className={coursesOpen ? "block mt-4 space-y-4 font-normal" : "hidden"}>
              <Link to="/courses" className="navLink">Our Courses</Link>
              <Link to="/courses" className="navLink">Curriculum</Link>
            </div>
          </div>
          <Link to="/portfolio" className="navLink">Portfolio</Link>
          <Link to="/contact" className="navLink">Contact</Link>
        </div>
      </div>

      {/* Search */}
      <div className="hidden p-2 rounded md:flex self-center mx-3 border-solid border-2 border-black">
        <input
          type="search"
          placeholder="Search..."
          className="outline-none focus:outline-none min-w-3em"
        />
        <button id="searchButton" aria-label="Search"><i className="fas fa-search"></i></button>
      </div>
    </nav>
  );
}
