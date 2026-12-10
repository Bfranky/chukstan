import Image from "next/image";
import { ABOUT_POINTS, QUICK_STATS } from "@/data/farmData";

export default function AboutAndStats() {
  return (
    <>
      {/* Quick Stats Strip */}
      <section
        aria-label="Farm highlights"
        className="bg-[#F7F6F1] border-b border-[#1B4332]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {QUICK_STATS.map((stat) => (
              <div
                key={stat.value}
                className="bg-white rounded-lg p-4 sm:p-5 border border-[#1B4332]/10 shadow-xs"
              >
                <p className="font-heading text-lg sm:text-xl font-bold text-[#1B4332]">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#1A1A1A]/75 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="scroll-mt-20 py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            {/* Real Farm Photo */}
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden shadow-md bg-[#F7F6F1]">
              <Image
                src="/images/about-farmer.webp"
                alt="Poultry care specialist holding healthy layer hens at the farm"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Text & Checkmarks */}
            <div>
              <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#1B4332] bg-[#F7F6F1] px-3 py-1 rounded-full">
                About Chukstan Zenox Farm
              </span>
              <h2 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A] leading-tight">
                One Integrated Agricultural Hub in the Heart of Aba
              </h2>
              <p className="mt-4 text-[#1A1A1A]/80 leading-relaxed text-base">
                Strategically located along Uratta Road in Aba, Abia State,
                Chukstan Zenox Farm combines commercial egg production, animal
                feed milling, catfish hatchery operations, and poultry equipment
                supply under one roof—giving Southeastern Nigerian farmers and
                wholesale buyers dependable quality at farm-gate value.
              </p>

              <ul className="mt-6 space-y-4">
                {ABOUT_POINTS.map((point) => (
                  <li key={point.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1B4332] text-[#F2A900]">
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                    </span>
                    <div>
                      <h3 className="font-heading font-semibold text-[#1A1A1A] text-base">
                        {point.title}
                      </h3>
                      <p className="text-sm text-[#1A1A1A]/75 leading-relaxed">
                        {point.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
