import Image from "next/image";
import { PRODUCT_DIVISIONS } from "@/data/farmData";

interface ProductsSectionProps {
  onEnquire: (productId: string) => void;
}

export default function ProductsSection({ onEnquire }: ProductsSectionProps) {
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
              className="scroll-mt-24 flex flex-col rounded-xl border border-[#1B4332]/12 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Consistent 4:3 aspect ratio */}
              <div className="relative aspect-[4/3] w-full bg-[#F7F6F1]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col flex-1 p-5">
                <h3 className="font-heading text-lg font-bold text-[#1A1A1A]">
                  {product.title}
                </h3>
                <p className="mt-2 text-sm text-[#1A1A1A]/75 leading-relaxed line-clamp-2 flex-1">
                  {product.description}
                </p>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onEnquire(product.id)}
                    className="w-full min-h-[44px] px-4 rounded-md bg-[#1B4332] text-white font-semibold text-sm hover:bg-[#133124] transition-colors cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
