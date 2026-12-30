import { useState } from "react";
import PageBanner from "../components/PageBanner.jsx";
import { courses } from "../data/courses.js";

const TAX_RATE = 0.15;
const rand = (amount) => "R" + amount.toFixed(2);

export default function Courses() {
  const [items, setItems] = useState(courses);
  const [quantities, setQuantities] = useState({});

  const changeQty = (name, change) =>
    setQuantities((q) => ({ ...q, [name]: Math.max(0, (q[name] || 0) + change) }));

  const remove = (name) => setItems((list) => list.filter((course) => course.name !== name));

  const subtotal = items.reduce(
    (sum, course) => sum + (course.price || 0) * (quantities[course.name] || 0),
    0
  );

  const totals = [
    { key: "Subtotal", value: subtotal },
    { key: "Taxes (15%)", value: subtotal * TAX_RATE },
    { key: "Total", value: subtotal * (1 + TAX_RATE) },
  ];

  return (
    <>
      <PageBanner title="Courses" />

      <section className="max-w-[60rem] mx-auto p-4 pt-12">
        <ol>
          {items.map((course) => {
            const qty = quantities[course.name] || 0;
            const hasPrice = course.price !== null;

            return (
              <li
                key={course.name}
                className="group flex min-h-[12rem] mb-12 border border-[#bdc3c7] hover:border-[#3498db]"
              >
                <div className="flex-1 p-2">
                  <h4 className="text-[2em] font-bold leading-tight tracking-tight mb-1">
                    {course.name}
                  </h4>
                  <p className="text-lg">{course.desc}</p>
                  <div className="text-2xl mt-2.5">
                    Price: {hasPrice ? "R" + course.price : "TBC"}
                  </div>
                </div>

                <div className="w-[110px] sm:w-[125px] shrink-0 flex flex-col border-l border-[#bdc3c7] group-hover:border-[#3498db]">
                  <div className="flex text-[#686868]">
                    <button
                      aria-label={`Remove one ${course.name}`}
                      disabled={!hasPrice}
                      onClick={() => changeQty(course.name, -1)}
                      className="w-1/3 py-2 hover:bg-[#3498db] hover:text-[#ecf0f1] disabled:opacity-40"
                    >
                      &minus;
                    </button>
                    <div className="w-1/3 py-2 text-center">{qty}</div>
                    <button
                      aria-label={`Add one ${course.name}`}
                      disabled={!hasPrice}
                      onClick={() => changeQty(course.name, 1)}
                      className="w-1/3 py-2 hover:bg-[#3498db] hover:text-[#ecf0f1] disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => remove(course.name)}
                    className="mt-auto w-full py-2 text-sm bg-[#e74c3c] hover:bg-[#c0392b] text-[#ecf0f1] transition-all duration-200"
                  >
                    Remove
                  </button>
                  <div className="p-2 text-xl text-right border-t border-[#bdc3c7] text-[#95a5a6] group-hover:bg-[#3498db] group-hover:text-[#ecf0f1] group-hover:border-[#3498db]">
                    {rand((course.price || 0) * qty)}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <footer className="sticky bottom-0 mb-12 grid grid-cols-2 sm:grid-cols-4 bg-[rgb(0,150,0)] text-black border-t border-[#bdc3c7]">
          {totals.map((total) => (
            <div key={total.key} className="group/total p-2 leading-tight border-r border-[#bdc3c7]">
              <div className="text-lg text-[#bdc3c7] group-hover/total:text-[#333] transition-all duration-200">
                {total.key}
              </div>
              <div className="text-2xl sm:text-[2em]">{rand(total.value)}</div>
            </div>
          ))}
          <div className="flex items-center justify-end">
            <button className="bg-[#bdc3c7] hover:bg-primary hover:text-[#ecf0f1] px-3 py-2 transition-all duration-200">
              Checkout
            </button>
          </div>
        </footer>
      </section>
    </>
  );
}
