import PageBanner from "../components/PageBanner.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

const inputClass =
  "w-full border border-gray-500 rounded-md px-3 py-2 text-[15px] outline-none";

export default function Contact() {
  return (
    <>
      <PageBanner title="Contact us" />

      <div className="p-4 py-12 space-y-10 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-5 lg:px-[200px] lg:py-[60px]">
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <SectionHeading title="Send us a Message" />

          <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
            <input type="text" name="name" placeholder="Your name" className={inputClass} />
            <input type="email" name="email" placeholder="Your email" className={inputClass} />
            <input type="tel" name="phone" placeholder="Phone Number" className={inputClass} />
          </div>
          <textarea
            name="message"
            rows="8"
            placeholder="Your message"
            className="w-full border border-gray-500 px-3 py-2 text-lg outline-none"
          ></textarea>
          <button className="block w-full lg:w-auto bg-primary border border-primary rounded-md text-white text-lg px-4 py-2">
            Send email
          </button>
        </form>

        <section className="space-y-6">
          <SectionHeading title="Contact info" />

          <p className="text-lg">
            <i className="fas fa-envelope w-7 text-primary"></i>
            info@code4ct.com
          </p>
          <p className="text-lg">
            <i className="fas fa-phone w-7 text-primary"></i>
            021 685 0991
          </p>
          <p className="text-lg flex">
            <i className="fas fa-map-marker-alt w-7 shrink-0 mt-1 text-primary"></i>
            <span>
              Innovate South Africa,
              <br />
              403 Old Castle Brewery, 6 Beach Rd,
              <br />
              Woodstock, Cape Town, 7915
            </span>
          </p>
        </section>
      </div>

      <iframe
        title="Map"
        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1655.321978657781!2d18.448715!3d-33.924562!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xe3d98aec2cc1ee1c!2sUrbantek!5e0!3m2!1sen!2sus!4v1529619648381"
        className="block w-full h-[600px] border-0"
        allowFullScreen
      ></iframe>
    </>
  );
}
