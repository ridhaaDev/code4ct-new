import { Link } from "react-router-dom";

// Grey title strip with breadcrumb at the top of the inner pages
export default function PageBanner({ title }) {
  return (
    <section className="w-full bg-[#ccc] border border-black py-[5%] text-center">
      <h1 className="text-[2em] font-bold m-5 uppercase">{title}</h1>
      <div className="text-[15px] space-x-2">
        <Link to="/" className="text-red-600">HOME</Link>
        <i className="fas fa-arrow-right"></i>
        <span className="uppercase">{title}</span>
      </div>
    </section>
  );
}
