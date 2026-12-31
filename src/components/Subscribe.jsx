export default function Subscribe() {
  return (
    <section className="px-4 py-16 flex flex-col gap-3 text-center">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
        <i className="fas fa-paper-plane mr-3 text-primary"></i>
        Subscribe to us
      </h2>
      <p className="block">Join us and become a #FriendofCode4CT.</p>

      <form className="mt-3 flex justify-center" onSubmit={(e) => e.preventDefault()}>
        <input
          type="email"
          name="email"
          aria-label="Email"
          className="w-64 max-w-full rounded-l-lg border border-r-0 border-slate-300 px-4 py-2.5 text-slate-900 placeholder:text-slate-400 outline-none focus:border-primary"
          placeholder="Enter your email"
        />
        <button className="rounded-r-lg border border-primary bg-primary px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-slate-900 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white">
          Submit
        </button>
      </form>
    </section>
  );
}
