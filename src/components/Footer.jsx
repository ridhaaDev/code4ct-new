export default function Footer() {
  return (
    <>
      <footer className="p-4 space-y-5 md:space-y-0 md:grid md:grid-cols-3 md:gap-5 lg:px-[200px] lg:py-[50px]">
        <article>
          <h2 className="text-2xl font-bold mb-2">Contact</h2>
          <p className="text-lg">
            <i className="fas fa-map-marker-alt w-6 text-primary"></i>
            Physical address: Innovate South Africa, 403 Old Castle Brewery, 6
            Beach Rd,
            <br /> Woodstock, Cape Town, 7915
            <br />
            <i className="fas fa-envelope w-6 text-primary"></i>
            Email: info@code4ct.com
            <br />
            <i className="fas fa-phone w-6 text-primary"></i>
            Tel: 021 685 0991
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-bold mb-2">Company</h2>
          <ul className="list-disc pl-5 text-lg">
            <li>About us</li>
            <li>Contact us</li>
            <li>Blog</li>
            <li>Testimonials</li>
            <li>Affiliate programme</li>
          </ul>
        </article>

        <article>
          <h2 className="text-2xl font-bold mb-2">Help and Support</h2>
          <ul className="list-disc pl-5 text-lg">
            <li>Help Centre</li>
            <li>Free sample templates</li>
            <li>Refund policy</li>
            <li>Report spam</li>
          </ul>
        </article>
      </footer>

      <div className="w-full bg-primary text-white text-lg p-3 md:flex md:justify-between lg:px-[200px]">
        <p>Copyright (c) 2018 Code4CT All Rights Reserved.</p>
        <p className="space-x-5">
          <span>Follow us:</span>
          <i className="fab fa-facebook-f"></i>
          <i className="fab fa-twitter"></i>
          <i className="fab fa-pinterest-p"></i>
          <i className="fab fa-google-plus-g"></i>
          <i className="fab fa-linkedin-in"></i>
        </p>
      </div>
    </>
  );
}
