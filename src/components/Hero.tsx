import Image from "next/image";
import { FARM_CONTACT, HERO_TELEMETRY } from "@/data/farmData";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-center overflow-hidden bg-[#133124]"
    >
      {/* Background Farm Photo - only hero gets priority */}
      <Image
        src="/images/hero-poultry.webp"
        alt="Inside Chukstan Zenox Farm organized poultry layer house with rows of hens"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* ~55% Dark Green Overlay */}
      <div
        className="absolute inset-0 bg-[#133124]/60 lg:bg-gradient-to-r lg:from-[#133124]/85 lg:via-[#1B4332]/65 lg:to-[#133124]/45"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Primary Hero Copy: centered on mobile, left-aligned on desktop */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[#F2A900] text-xs sm:text-sm font-semibold tracking-wide uppercase mb-5">
              <span className="h-2 w-2 rounded-full bg-[#F2A900]" />
              Uratta Road, Aba • Abia State, Nigeria
            </span>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-white leading-[1.14] tracking-tight">
              Eggs, Feed, Fingerlings &amp; Poultry Equipment, All From One Farm.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed">
              Chukstan Zenox Farm is Aba&apos;s vertically integrated livestock,
              aquaculture, and feed milling hub—serving egg traders, commercial
              farmers, fish farmers, and agro-dealers across Abia, Imo, Rivers,
              and Akwa Ibom.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto">
              <a
                href="#contact"
                className="inline-flex items-center justify-center min-h-[48px] w-full sm:w-auto px-8 rounded-md bg-[#F2A900] text-[#1A1A1A] font-semibold text-base hover:bg-[#D99600] transition-colors shadow-lg"
              >
                Order Now
              </a>
              <a
                href={FARM_CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-8 rounded-md border-2 border-white text-white font-semibold text-base hover:bg-white hover:text-[#1B4332] transition-colors"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                  />
                </svg>
                Call Us
              </a>
            </div>
          </div>

          {/* Desktop Agrotech Glassmorphic Operations Snapshot */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="rounded-2xl bg-[#133124]/70 backdrop-blur-md border border-white/20 p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F2A900]">
                    Integrated Agro-Hub
                  </p>
                  <p className="font-heading text-base font-bold text-white mt-0.5">
                    Farm-Gate Supply Snapshot
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-medium text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
                  Aba Dispatch Active
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {HERO_TELEMETRY.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl bg-white/10 border border-white/10 p-3.5"
                  >
                    <p className="text-[11px] uppercase tracking-wider text-white/70 font-medium">
                      {item.label}
                    </p>
                    <p className="mt-1 font-heading text-base font-bold text-[#F2A900]">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-xs text-white/80 leading-snug">
                      {item.sub}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3.5 border-t border-white/15 flex items-center justify-between text-xs text-white/85">
                <span>Need exact feed &amp; stock estimates?</span>
                <a
                  href="#agrotech-hub"
                  className="font-semibold text-[#F2A900] hover:underline"
                >
                  Open Planner →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
