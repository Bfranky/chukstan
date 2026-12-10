"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  CUSTOMERS_SERVED,
  FARM_CONTACT,
  GALLERY_ITEMS,
  ORDER_STEPS,
  WHY_CHOOSE_US,
} from "@/data/farmData";

export default function ValueAndOrderSections() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex]);

  const activeItem =
    lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <>
      {/* Why Choose Us - Off-White Background */}
      <section id="why-us" className="scroll-mt-20 py-14 sm:py-20 bg-[#F7F6F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#1B4332] bg-white px-3 py-1 rounded-full border border-[#1B4332]/10">
              Why Choose Us
            </span>
            <h2 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A]">
              Built for Farmers, Traders &amp; Institutional Buyers
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((benefit, index) => (
              <div
                key={benefit.title}
                className="bg-white rounded-xl p-6 border border-[#1B4332]/10 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#1B4332] text-[#F2A900] font-heading font-bold text-sm">
                  0{index + 1}
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#1A1A1A]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm text-[#1A1A1A]/75 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Order - 3 Steps */}
      <section id="how-to-order" className="scroll-mt-20 py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#1B4332] bg-[#F7F6F1] px-3 py-1 rounded-full">
              Simple Process
            </span>
            <h2 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A]">
              How to Order
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {ORDER_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-xl border border-[#1B4332]/12 bg-[#F7F6F1]/60 p-6 sm:p-7"
              >
                <span className="inline-flex items-center justify-center px-3 py-1 rounded-md bg-[#F2A900] text-[#1A1A1A] font-heading font-bold text-sm">
                  Step {item.step}
                </span>
                <h3 className="mt-4 font-heading text-xl font-bold text-[#1A1A1A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#1A1A1A]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery - 6-image 1:1 grid (2 cols mobile, 3 cols desktop) with Lightbox */}
      <section
        id="gallery"
        className="scroll-mt-20 py-14 sm:py-20 bg-[#F7F6F1] border-t border-[#1B4332]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#1B4332] bg-white px-3 py-1 rounded-full border border-[#1B4332]/10">
              Farm Operations
            </span>
            <h2 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A]">
              Inside Chukstan Zenox Farm
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#1A1A1A]/75">
              Daily egg grading, layer housing, feed milling inputs, and
              aquaculture ponds at Uratta Road, Aba. Tap any photo to inspect.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${item.caption} photo`}
                className="group relative aspect-square w-full overflow-hidden rounded-xl bg-white shadow-sm text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#F2A900]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#133124]/90 via-[#133124]/50 to-transparent p-3 sm:p-4 flex items-end justify-between gap-2">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider font-semibold text-[#F2A900]">
                      {item.division}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-white">
                      {item.caption}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#133124]/90 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl overflow-hidden bg-[#0e251b] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-square sm:aspect-[4/3] w-full bg-black">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
                className="absolute top-3 right-3 h-11 w-11 rounded-full bg-[#133124]/85 text-white flex items-center justify-center hover:bg-[#F2A900] hover:text-[#1A1A1A] transition-colors cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="p-4 sm:p-5 flex items-center justify-between gap-4 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F2A900]">
                  {activeItem.division}
                </p>
                <p className="font-heading text-base sm:text-lg font-bold">
                  {activeItem.caption}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + GALLERY_ITEMS.length) %
                        GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous photo"
                  className="min-h-[44px] min-w-[44px] rounded-md border border-white/25 text-white hover:bg-white hover:text-[#133124] transition-colors cursor-pointer flex items-center justify-center"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)
                  }
                  aria-label="Next photo"
                  className="min-h-[44px] min-w-[44px] rounded-md border border-white/25 text-white hover:bg-white hover:text-[#133124] transition-colors cursor-pointer flex items-center justify-center"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Customers Served */}
      <section
        aria-label="Customers we serve"
        className="py-10 sm:py-12 bg-white border-y border-[#1B4332]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <p className="font-heading text-sm uppercase tracking-wider font-bold text-[#1B4332] shrink-0">
              Customers We Serve:
            </p>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              {CUSTOMERS_SERVED.map((segment) => (
                <span
                  key={segment}
                  className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#F7F6F1] border border-[#1B4332]/15 text-xs sm:text-sm font-medium text-[#1A1A1A]"
                >
                  {segment}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#1B4332] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
              Need bulk supply? Talk to us today.
            </h2>
            <p className="mt-2 text-white/85 text-sm sm:text-base max-w-2xl">
              Lock in wholesale rates on egg crates, 25kg/50kg feed bags,
              fingerling batches, or battery cage installations.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
            <a
              href="#contact"
              className="inline-flex items-center justify-center min-h-[48px] w-full sm:w-auto px-7 rounded-md bg-[#F2A900] text-[#1A1A1A] font-semibold text-base hover:bg-[#D99600] transition-colors shadow-sm"
            >
              Request Bulk Quote
            </a>
            <a
              href={FARM_CONTACT.phoneHref}
              className="inline-flex items-center justify-center min-h-[48px] w-full sm:w-auto px-6 rounded-md border border-white/40 text-white font-semibold text-base hover:bg-white hover:text-[#1B4332] transition-colors"
            >
              {FARM_CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
