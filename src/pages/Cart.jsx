import { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner.jsx";
import QtyStepper from "../components/QtyStepper.jsx";
import { clearCart, rand, removeFromCart, useCart } from "../cart.js";

export default function Cart() {
  const { lines, count, subtotal, tax, total } = useCart();
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  return (
    <>
      <PageBanner title="Cart" />

      <section className="mx-auto max-w-[1100px] px-4 py-10 lg:px-8">
        {lines.length === 0 ? (
          <div className="mx-auto max-w-md rounded-2xl border border-dashed border-slate-300 px-6 py-14 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <i className="fas fa-shopping-cart text-xl"></i>
            </span>
            <h2 className="mt-4 text-xl font-semibold text-slate-900">Your cart is empty</h2>
            <p className="mt-1 text-sm text-slate-500">Add a course and it will show up here.</p>
            <Link
              to="/courses"
              className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
            >
              Browse courses
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
            {/* Line items */}
            <div>
              <div className="flex items-baseline justify-between">
                <h2 className="text-xl font-semibold text-slate-900">
                  {count} {count === 1 ? "place" : "places"} on {lines.length}{" "}
                  {lines.length === 1 ? "course" : "courses"}
                </h2>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-sm font-medium text-slate-500 underline underline-offset-4 hover:text-red-600"
                >
                  Clear cart
                </button>
              </div>

              <ul className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                {lines.map((line) => (
                  <li key={line.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 p-4 sm:p-5">
                    <div className="min-w-[12rem] flex-1">
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {line.category}
                      </div>
                      <div className="mt-0.5 font-semibold text-slate-900">{line.name}</div>
                      <div className="mt-0.5 text-sm text-slate-500">{rand(line.price)} per place</div>
                    </div>

                    <QtyStepper id={line.id} name={line.name} qty={line.qty} />

                    <div className="w-24 text-right text-lg font-bold tabular-nums text-slate-900">
                      {rand(line.total)}
                    </div>

                    <button
                      type="button"
                      aria-label={`Remove ${line.name} from cart`}
                      onClick={() => removeFromCart(line.id)}
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </li>
                ))}
              </ul>

              <Link
                to="/courses"
                className="mt-5 inline-block text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                <i className="fas fa-arrow-left mr-2"></i>Keep browsing courses
              </Link>
            </div>

            {/* Order summary */}
            <aside className="rounded-xl border border-slate-200 bg-slate-50 p-6 lg:sticky lg:top-[104px]">
              <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>

              <dl className="mt-4 space-y-2 text-sm text-slate-600">
                <div className="flex justify-between">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums">{rand(subtotal, 2)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>VAT (15%)</dt>
                  <dd className="tabular-nums">{rand(tax, 2)}</dd>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-3 text-lg font-bold text-slate-900">
                  <dt>Total</dt>
                  <dd className="tabular-nums">{rand(total, 2)}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => setCheckoutNotice(true)}
                className="mt-6 w-full rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white transition-colors hover:bg-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Checkout
              </button>

              {checkoutNotice && (
                <p role="status" className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                  Online payment isn't available yet. Please{" "}
                  <Link to="/contact" className="font-semibold underline underline-offset-2">
                    contact us
                  </Link>{" "}
                  to complete your enrolment. Your cart is saved on this device.
                </p>
              )}
            </aside>
          </div>
        )}
      </section>
    </>
  );
}
