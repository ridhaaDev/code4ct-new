import { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner.jsx";
import QtyStepper from "../components/QtyStepper.jsx";
import { addToCart, rand, useCart } from "../cart.js";
import { categories, courses } from "../data/courses.js";

export default function Courses() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const { quantities, count, subtotal } = useCart();

  const search = query.trim().toLowerCase();
  const visible = courses.filter(
    (course) =>
      (category === "All" || course.category === category) &&
      (!search || (course.name + " " + course.desc).toLowerCase().includes(search))
  );

  const chip = (active) =>
    `rounded-full border px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
      active
        ? "border-slate-900 bg-slate-900 text-white"
        : "border-slate-300 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900"
    }`;

  // Add to cart, or Enquire for a course without a price yet
  const action = (course, tone) => {
    const look =
      tone === "light"
        ? "bg-primary text-slate-900 hover:bg-white focus-visible:ring-white focus-visible:ring-offset-slate-900"
        : "bg-slate-900 text-white hover:bg-slate-700 focus-visible:ring-primary";
    const base = `rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${look}`;

    return course.price === null ? (
      <Link to="/contact" aria-label={`Enquire about ${course.name}`} className={base}>
        Enquire<i className="fas fa-arrow-right ml-2"></i>
      </Link>
    ) : (
      <button type="button" onClick={() => addToCart(course.id)} aria-label={`Add ${course.name} to cart`} className={base}>
        <i className="fas fa-cart-plus mr-2"></i>Add to cart
      </button>
    );
  };

  return (
    <>
      <PageBanner title="Courses" />

      <section className={`mx-auto max-w-[1280px] px-4 pt-10 lg:px-8 ${count ? "pb-28" : "pb-16"}`}>
        {/* Filters */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {["All", ...categories].map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
                className={chip(category === name)}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25 lg:w-72">
            <i className="fas fa-search text-sm text-slate-400"></i>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses..."
              aria-label="Search courses"
              className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none"
            />
          </div>
        </div>

        <p className="mt-6 text-sm text-slate-500" aria-live="polite">
          {visible.length} {visible.length === 1 ? "course" : "courses"}
        </p>

        {/* Catalogue */}
        {visible.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-12 text-center">
            <p className="font-semibold text-slate-900">No courses match that search</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="mt-3 text-sm font-medium text-slate-600 underline underline-offset-4 hover:text-slate-900"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <ul className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((course) => {
              const qty = quantities[course.id] || 0;
              const hasPrice = course.price !== null;

              return (
                <li
                  key={course.id}
                  className={`group relative flex flex-col overflow-hidden rounded-xl border bg-white p-5 transition-shadow hover:shadow-lg hover:shadow-slate-900/5 ${
                    qty ? "border-primary ring-1 ring-primary" : "border-slate-200"
                  }`}
                >
                  <div className="flex min-h-[22px] items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {course.category}
                    </span>
                    {qty > 0 && (
                      <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-[#a0483c]">
                        <i className="fas fa-check mr-1"></i>In cart
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-lg font-semibold leading-snug text-slate-900">{course.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{course.desc}</p>

                  <div className="mt-auto flex min-h-[62px] items-center justify-between gap-3 pt-5">
                    <div className="text-xl font-bold text-slate-900">
                      {hasPrice ? rand(course.price) : <span className="text-base font-semibold text-slate-500">Price TBC</span>}
                    </div>

                    {qty ? (
                      <QtyStepper id={course.id} name={course.name} qty={qty} />
                    ) : (
                      // Touch screens cannot hover, so they get the action in place
                      <span className="[@media(hover:hover)]:hidden">{action(course, "dark")}</span>
                    )}
                  </div>

                  {/* Slides up over the price row on hover or keyboard focus */}
                  {!qty && (
                    <div className="absolute inset-x-0 bottom-0 hidden h-[82px] translate-y-full items-center justify-between gap-3 bg-slate-900 px-5 transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0 motion-reduce:transition-none [@media(hover:hover)]:flex">
                      <div className="text-xl font-bold text-white">
                        {hasPrice ? rand(course.price) : <span className="text-base font-semibold text-slate-300">Price TBC</span>}
                      </div>
                      {action(course, "light")}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Cart bar: appears once something is in the cart */}
      {count > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 pointer-events-none">
          <div className="pointer-events-auto flex w-full max-w-xl items-center justify-between gap-4 rounded-2xl bg-slate-900 py-3 pl-5 pr-3 text-white shadow-2xl shadow-slate-900/30">
            <div className="leading-tight">
              <div className="text-sm text-slate-300">
                {count} {count === 1 ? "place" : "places"} in your cart
              </div>
              <div className="text-lg font-bold tabular-nums">{rand(subtotal)}</div>
            </div>
            <Link
              to="/cart"
              className="shrink-0 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-white"
            >
              View cart<i className="fas fa-arrow-right ml-2"></i>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
