import { useEffect, useState } from "react";

export default function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed right-[30px] bottom-[40px] z-40 px-5 py-3 bg-[rgba(178,178,178,0.7)] hover:bg-[rgb(178,178,178)] transition-all duration-500 ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
    >
      <i className="fa fa-angle-up text-[30px]"></i>
    </button>
  );
}
