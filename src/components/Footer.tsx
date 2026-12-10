import { FARM_CONTACT } from "@/data/farmData";

export default function Footer() {
  return (
    <>
      <footer className="bg-[#133124] text-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          {/* 4 Columns stacked on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {/* Column 1: Brand & Blurb */}
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F2A900] text-[#1A1A1A] font-heading font-extrabold text-lg">
                  CZ
                </span>
                <div>
                  <span className="block font-heading font-bold text-lg text-white">
                    {FARM_CONTACT.name}
                  </span>
                  <span className="block text-[11px] uppercase tracking-wider text-[#F2A900]">
                    Integrated Agribusiness
                  </span>
                </div>
              </div>
              <p className="mt-4 text-sm text-white/80 leading-relaxed">
                Integrated livestock, aquaculture, feed milling, and poultry
                equipment supply serving commercial and smallholder farmers from
                Uratta Road, Aba.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="font-heading text-base font-semibold text-white">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <a
                    href="#home"
                    className="hover:text-[#F2A900] transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="hover:text-[#F2A900] transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#why-us"
                    className="hover:text-[#F2A900] transition-colors"
                  >
                    Why Choose Us
                  </a>
                </li>
                <li>
                  <a
                    href="#how-to-order"
                    className="hover:text-[#F2A900] transition-colors"
                  >
                    How to Order
                  </a>
                </li>
                <li>
                  <a
                    href="#gallery"
                    className="hover:text-[#F2A900] transition-colors"
                  >
                    Farm Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:text-[#F2A900] transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Products */}
            <div>
              <h3 className="font-heading text-base font-semibold text-white">
                Products &amp; Divisions
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <a
                    href="#products"
                    className="hover:text-[#F2A900] transition-colors"
                  >
                    Commercial Table Eggs
                  </a>
                </li>
                <li>
                  <a
                    href="#products"
                    className="hover:text-[#F2A900] transition-colors"
                  >
                    Animal Feed Milling
                  </a>
                </li>
                <li>
                  <a
                    href="#hatchery"
                    className="hover:text-[#F2A900] transition-colors"
                  >
                    Catfish Fingerlings Hatchery
                  </a>
                </li>
                <li>
                  <a
                    href="#products"
                    className="hover:text-[#F2A900] transition-colors"
                  >
                    Poultry Equipment &amp; Cages
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact Details */}
            <div>
              <h3 className="font-heading text-base font-semibold text-white">
                Contact Details
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                <li>{FARM_CONTACT.address}</li>
                <li>
                  <a
                    href={FARM_CONTACT.phoneHref}
                    className="hover:text-[#F2A900] transition-colors font-medium"
                  >
                    {FARM_CONTACT.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={FARM_CONTACT.emailHref}
                    className="hover:text-[#F2A900] transition-colors break-all"
                  >
                    {FARM_CONTACT.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/10 bg-[#0e251b]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-white/75 text-center sm:text-left">
            <p>© 2026 Chukstan Zenox Farm. All rights reserved.</p>
            <p>Uratta Road, Aba • Abia State, Nigeria</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (Bottom Right) */}
      <a
        href={FARM_CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Chukstan Zenox Farm on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 min-h-[48px] px-4 rounded-full bg-[#25D366] text-white font-semibold text-sm shadow-xl hover:bg-[#1ebe5a] transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#F2A900]"
      >
        <svg
          className="w-6 h-6 shrink-0 fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.344-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.609-.391.813-.391.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.406-.469.547-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.141.688-.078.188-.219.797-.922 1.016-1.234.219-.313.422-.266.719-.156.297.109 1.875.891 2.203 1.047.328.156.547.234.625.359.078.125.078.734-.172 1.438z" />
        </svg>
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </>
  );
}
