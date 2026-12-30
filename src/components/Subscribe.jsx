export default function Subscribe() {
  return (
    <section className="py-12 flex flex-col gap-4 text-center">
      <h1 className="text-3xl">
        <i className="fas fa-paper-plane mr-3 text-primary"></i>
        Subscribe to us
      </h1>
      <p className="block">Join us and become a #FriendofCode4CT.</p>

      <form className="flex justify-center" onSubmit={(e) => e.preventDefault()}>
        <input
          type="email"
          name="email"
          aria-label="Email"
          className="border-[1px] border-solid border-black rounded-l-md px-4 py-2"
          placeholder="Enter your email"
        />
        <button className="bg-primary border-[1px] border-solid border-black border-l-0 rounded-r-md px-4 py-2">
          Submit
        </button>
      </form>
    </section>
  );
}
