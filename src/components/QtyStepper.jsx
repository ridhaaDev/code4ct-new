import { MAX_QTY, setQty } from "../cart.js";

// − 2 + control; going below 1 removes the course from the cart
export default function QtyStepper({ id, name, qty }) {
  const button =
    "flex h-10 w-10 items-center justify-center text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:opacity-30 disabled:hover:bg-transparent focus:outline-none focus-visible:bg-slate-100";

  return (
    <div className="inline-flex items-center overflow-hidden rounded-lg border border-slate-300 bg-white">
      <button
        type="button"
        aria-label={qty === 1 ? `Remove ${name} from cart` : `One fewer place on ${name}`}
        onClick={() => setQty(id, qty - 1)}
        className={button}
      >
        <i className={`fas ${qty === 1 ? "fa-trash-alt" : "fa-minus"} text-xs`}></i>
      </button>
      <span aria-live="polite" className="w-9 text-center text-sm font-semibold tabular-nums text-slate-900">
        {qty}
      </span>
      <button
        type="button"
        aria-label={`One more place on ${name}`}
        disabled={qty >= MAX_QTY}
        onClick={() => setQty(id, qty + 1)}
        className={button}
      >
        <i className="fas fa-plus text-xs"></i>
      </button>
    </div>
  );
}
