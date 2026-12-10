"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PRODUCT_DIVISIONS, ProductDivision } from "@/data/farmData";

interface ProductsSectionProps {
  onEnquire: (productId: string) => void;
}

export default function ProductsSection({ onEnquire }: ProductsSectionProps) {
  const [activeProduct, setActiveProduct] = useState<ProductDivision | null>(
    null
  );

  useEffect(() => {
    if (!activeProduct) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProduct(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeProduct]);

  return (
    <section
      id="products"
      className="scroll-mt-20 py-14 sm:py-20 bg-white border-t border-[#1B4332]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#1B4332] bg-[#F7F6F1] px-3 py-1 rounded-full">
            Our Core Divisions
          </span>
          <h2 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A]">
            Products &amp; Farm Divisions
          </h2>
          <p className="mt-3 text-[#1A1A1A]/75 text-base">
            From daily wholesale egg crates and balanced livestock feeds to
            vigorous catfish fingerlings and commercial poultry hardware.
          </p>
        </div>

        {/* 1 col mobile, 2 col tablet, 4 col desktop */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCT_DIVISIONS.map((product) => (
            <article
              key={product.id}
              id={product.anchorId}
              className="group scroll-mt-24 flex flex-col rounded-xl border border-[#1B4332]/12 bg-white overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              {/* Consistent 4:3 aspect ratio */}
              <div className="relative aspect-[4/3] w-full bg-[#F7F6F1] overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col flex-1 p-5">
                <h3 className="font-heading text-lg font-bold text-[#1A1A1A]">
                  {product.title}
                </h3>
                <p className="mt-2 text-sm text-[#1A1A1A]/75 leading-relaxed line-clamp-2 flex-1">
                  {product.description}
                </p>
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveProduct(product)}
                    className="min-h-[44px] px-3 rounded-md border border-[#1B4332]/25 text-[#1B4332] font-semibold text-sm hover:bg-[#F7F6F1] transition-colors cursor-pointer"
                  >
                    Specs
                  </button>
                  <button
                    type="button"
                    onClick={() => onEnquire(product.id)}
                    className="min-h-[44px] px-3 rounded-md bg-[#1B4332] text-white font-semibold text-sm hover:bg-[#133124] transition-colors cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Division Specification Modal */}
      {activeProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="division-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#133124]/75 backdrop-blur-xs"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white overflow-hidden shadow-2xl border border-[#1B4332]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-[#F7F6F1]">
              <Image
                src={activeProduct.image}
                alt={activeProduct.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, 512px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                aria-label="Close specifications modal"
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

            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4332]">
                {activeProduct.tagline}
              </p>
              <h3
                id="division-modal-title"
                className="mt-1 font-heading text-2xl font-bold text-[#1A1A1A]"
              >
                {activeProduct.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#1B4332] bg-[#F7F6F1] px-3 py-2 rounded-lg">
                Packaging / Format: {activeProduct.packaging}
              </p>

              <ul className="mt-4 space-y-2.5 text-sm text-[#1A1A1A]/85">
                {activeProduct.specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-2.5">
                    <span className="mt-1 h-2 w-2 rounded-full bg-[#F2A900] shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const id = activeProduct.id;
                    setActiveProduct(null);
                    onEnquire(id);
                  }}
                  className="flex-1 min-h-[44px] px-5 rounded-md bg-[#F2A900] text-[#1A1A1A] font-semibold text-sm hover:bg-[#D99600] transition-colors cursor-pointer"
                >
                  Enquire About {activeProduct.title}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveProduct(null)}
                  className="min-h-[44px] px-5 rounded-md border border-[#1B4332]/20 text-[#1A1A1A] font-medium text-sm hover:bg-[#F7F6F1] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
