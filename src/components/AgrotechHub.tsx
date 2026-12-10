"use client";

import { useState } from "react";
import { COMPLIANCE_PILLARS, HATCHERY_TELEMETRY } from "@/data/farmData";

interface AgrotechHubProps {
  onApplyPlan: (productId: string, summaryMessage: string) => void;
}

type EnterpriseType = "layers" | "broilers" | "catfish";
type GrowthPhase = "starter" | "grower" | "finisher";

const ENTERPRISE_CONFIG: Record<
  EnterpriseType,
  {
    label: string;
    unitLabel: string;
    min: number;
    max: number;
    step: number;
    defaultCount: number;
    productInterest: string;
    phases: Record<
      GrowthPhase,
      {
        label: string;
        feedName: string;
        kgPerUnitPerWeek: number;
        hardwareTip: string;
      }
    >;
  }
> = {
  layers: {
    label: "Layer Flock (Eggs)",
    unitLabel: "birds",
    min: 100,
    max: 5000,
    step: 100,
    defaultCount: 500,
    productInterest: "Animal Feed",
    phases: {
      starter: {
        label: "Chick (0–8 wks)",
        feedName: "Chukstan Chick Starter Mash",
        kgPerUnitPerWeek: 0.28,
        hardwareTip: "Gas/Electric Brooders + Chick Drinkers",
      },
      grower: {
        label: "Pullet (9–18 wks)",
        feedName: "Chukstan Grower Mash",
        kgPerUnitPerWeek: 0.52,
        hardwareTip: "Bell Drinkers + Hanging Feeders",
      },
      finisher: {
        label: "Active Layer (19+ wks)",
        feedName: "Chukstan Layer Mash / Pellets",
        kgPerUnitPerWeek: 0.84,
        hardwareTip: "A-Frame / H-Frame Galvanized Battery Cages + Egg Crates",
      },
    },
  },
  broilers: {
    label: "Broiler Batch",
    unitLabel: "birds",
    min: 100,
    max: 5000,
    step: 100,
    defaultCount: 500,
    productInterest: "Animal Feed",
    phases: {
      starter: {
        label: "Starter (0–3 wks)",
        feedName: "Chukstan Broiler Starter Crumble/Mash",
        kgPerUnitPerWeek: 0.35,
        hardwareTip: "Infrared Heat Lamps + Digital Thermo-Hygrometer",
      },
      grower: {
        label: "Grower (4–5 wks)",
        feedName: "Chukstan Broiler Finisher Transition",
        kgPerUnitPerWeek: 0.78,
        hardwareTip: "Automatic Pan Feeders + Nipple Lines",
      },
      finisher: {
        label: "Finisher (6–8 wks)",
        feedName: "Chukstan Broiler Finisher Pellets",
        kgPerUnitPerWeek: 1.05,
        hardwareTip: "Live Bird Transport Crates + Ventilation Fans",
      },
    },
  },
  catfish: {
    label: "Catfish Pond",
    unitLabel: "fish",
    min: 500,
    max: 10000,
    step: 500,
    defaultCount: 2000,
    productInterest: "Catfish Fingerlings",
    phases: {
      starter: {
        label: "Fingerlings (1–4 wks)",
        feedName: "Micro Floating Starter Feed (1.5mm–2mm)",
        kgPerUnitPerWeek: 0.015,
        hardwareTip: "Oxygenated Live Transit Bags + pH/DO Check",
      },
      grower: {
        label: "Juvenile (5–12 wks)",
        feedName: "Chukstan Floating Catfish Feed (3mm–4mm)",
        kgPerUnitPerWeek: 0.06,
        hardwareTip: "Size-Graded Juveniles + Pond Water Exchange",
      },
      finisher: {
        label: "Table Grow-Out (13+ wks)",
        feedName: "Chukstan Floating & Sinking Fish Feed (6mm–8mm)",
        kgPerUnitPerWeek: 0.14,
        hardwareTip: "Tarpaulin / Concrete / Earthen Pond Bulk Supply",
      },
    },
  },
};

export default function AgrotechHub({ onApplyPlan }: AgrotechHubProps) {
  const [activeTab, setActiveTab] = useState<"planner" | "standards">(
    "planner"
  );
  const [enterprise, setEnterprise] = useState<EnterpriseType>("layers");
  const [phase, setPhase] = useState<GrowthPhase>("finisher");
  const [count, setCount] = useState<number>(
    ENTERPRISE_CONFIG.layers.defaultCount
  );

  const currentEnterprise = ENTERPRISE_CONFIG[enterprise];
  const currentPhase = currentEnterprise.phases[phase];

  const weeklyKg = Math.round(count * currentPhase.kgPerUnitPerWeek);
  const bags25Kg = Math.max(1, Math.ceil(weeklyKg / 25));
  const bags50Kg = Math.max(1, Math.ceil(weeklyKg / 50));

  const handleEnterpriseChange = (next: EnterpriseType) => {
    setEnterprise(next);
    setCount(ENTERPRISE_CONFIG[next].defaultCount);
  };

  const handleApply = () => {
    const summary = `Supply Plan Estimate: ${count.toLocaleString()} ${
      currentEnterprise.unitLabel
    } (${currentEnterprise.label} — ${currentPhase.label}). Estimated need: ~${bags25Kg} x 25kg bags/week (${weeklyKg.toLocaleString()}kg) of ${
      currentPhase.feedName
    }, plus ${currentPhase.hardwareTip}.`;
    onApplyPlan(currentEnterprise.productInterest, summary);
  };

  return (
    <section
      id="agrotech-hub"
      className="scroll-mt-20 py-14 sm:py-20 bg-[#133124] text-white relative overflow-hidden"
    >
      {/* Subtle Agrotech Grid Texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(#F2A900 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#F2A900] bg-white/10 px-3 py-1 rounded-full border border-white/15">
              Smart Farm Operations
            </span>
            <h2 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              Plan Your Farm Supply &amp; Inspect Our Quality Standards
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-white/80">
              Estimate weekly feed bags for your flock or pond in seconds, or
              review the biosecurity, water quality, and mill QC benchmarks
              behind every Chukstan Zenox delivery.
            </p>
          </div>

          {/* Interactive Mode Switcher */}
          <div
            role="tablist"
            aria-label="Agrotech Hub views"
            className="inline-flex p-1 rounded-lg bg-[#0e251b] border border-white/15 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "planner"}
              onClick={() => setActiveTab("planner")}
              className={`min-h-[44px] px-4 sm:px-5 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === "planner"
                  ? "bg-[#F2A900] text-[#1A1A1A]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Feed &amp; Stock Planner
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "standards"}
              onClick={() => setActiveTab("standards")}
              className={`min-h-[44px] px-4 sm:px-5 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === "standards"
                  ? "bg-[#F2A900] text-[#1A1A1A]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Biosecurity &amp; SOP Bento
            </button>
          </div>
        </div>

        {activeTab === "planner" ? (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Controls */}
            <div className="lg:col-span-7 rounded-2xl bg-[#1B4332] border border-white/15 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F2A900]">
                  1. Select Operation Type
                </p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(Object.keys(ENTERPRISE_CONFIG) as EnterpriseType[]).map(
                    (key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleEnterpriseChange(key)}
                        className={`min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-semibold border transition-colors cursor-pointer text-left sm:text-center ${
                          enterprise === key
                            ? "bg-[#F2A900] text-[#1A1A1A] border-[#F2A900]"
                            : "bg-white/5 text-white border-white/15 hover:bg-white/10"
                        }`}
                      >
                        {ENTERPRISE_CONFIG[key].label}
                      </button>
                    )
                  )}
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="stock-slider"
                      className="text-xs font-semibold uppercase tracking-wider text-[#F2A900]"
                    >
                      2. Flock or Pond Stock Size
                    </label>
                    <span className="font-heading text-lg font-bold text-white">
                      {count.toLocaleString()} {currentEnterprise.unitLabel}
                    </span>
                  </div>
                  <input
                    id="stock-slider"
                    type="range"
                    min={currentEnterprise.min}
                    max={currentEnterprise.max}
                    step={currentEnterprise.step}
                    value={count}
                    onChange={(e) => setCount(Number(e.target.value))}
                    className="mt-3 w-full accent-[#F2A900] cursor-pointer h-2 rounded-lg bg-white/20"
                  />
                  <div className="mt-1.5 flex justify-between text-xs text-white/65">
                    <span>
                      {currentEnterprise.min.toLocaleString()}{" "}
                      {currentEnterprise.unitLabel}
                    </span>
                    <span>
                      {currentEnterprise.max.toLocaleString()}{" "}
                      {currentEnterprise.unitLabel}
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F2A900]">
                    3. Growth Phase
                  </p>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(["starter", "grower", "finisher"] as GrowthPhase[]).map(
                      (p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPhase(p)}
                          className={`min-h-[44px] px-3 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                            phase === p
                              ? "bg-white text-[#133124] border-white font-semibold"
                              : "bg-white/5 text-white/85 border-white/15 hover:bg-white/10"
                          }`}
                        >
                          {currentEnterprise.phases[p].label}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>

              <p className="text-xs text-white/65 border-t border-white/10 pt-4">
                Note: Weekly bag counts are planning estimates based on standard
                phase intake. Final ration schedules are confirmed with our
                Uratta Road team on order.
              </p>
            </div>

            {/* Right Live Calculation Output */}
            <div className="lg:col-span-5 rounded-2xl bg-white text-[#1A1A1A] p-6 sm:p-8 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1B4332] bg-[#F7F6F1] px-3 py-1 rounded-full">
                    Estimated Weekly Plan
                  </span>
                  <span className="text-xs font-medium text-[#1A1A1A]/60">
                    25kg / 50kg Sacks
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#F7F6F1] p-4 border border-[#1B4332]/10">
                    <p className="text-xs text-[#1A1A1A]/70 font-medium">
                      25kg Bags / Week
                    </p>
                    <p className="mt-1 font-heading text-3xl font-extrabold text-[#1B4332]">
                      ~{bags25Kg}
                    </p>
                    <p className="text-xs text-[#1A1A1A]/60 mt-0.5">
                      or ~{bags50Kg} × 50kg bags
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F7F6F1] p-4 border border-[#1B4332]/10">
                    <p className="text-xs text-[#1A1A1A]/70 font-medium">
                      Weekly Feed Volume
                    </p>
                    <p className="mt-1 font-heading text-3xl font-extrabold text-[#1B4332]">
                      {weeklyKg.toLocaleString()}
                      <span className="text-base font-semibold ml-1">kg</span>
                    </p>
                    <p className="text-xs text-[#1A1A1A]/60 mt-0.5">
                      for {count.toLocaleString()} {currentEnterprise.unitLabel}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-3 text-sm">
                  <div className="rounded-lg border border-[#1B4332]/12 p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4332]">
                      Recommended Formulation
                    </p>
                    <p className="mt-1 font-semibold text-[#1A1A1A]">
                      {currentPhase.feedName}
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#1B4332]/12 p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4332]">
                      Recommended Hardware &amp; Input Pairing
                    </p>
                    <p className="mt-1 font-medium text-[#1A1A1A]/85">
                      {currentPhase.hardwareTip}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleApply}
                className="mt-6 w-full min-h-[48px] px-6 rounded-md bg-[#F2A900] text-[#1A1A1A] font-semibold text-base hover:bg-[#D99600] transition-colors shadow-sm cursor-pointer"
              >
                Lock In This Supply Plan →
              </button>
            </div>
          </div>
        ) : (
          /* Bento Grid: SOPs, Hatchery Water Quality, Feed QC & Regulatory Readiness */
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {/* Bento Cell 1: Hatchery Water Telemetry */}
            <div className="lg:col-span-5 rounded-2xl bg-[#1B4332] border border-white/15 p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F2A900]">
                SOP 5.1 · Aquaculture Hatchery
              </p>
              <h3 className="mt-1.5 font-heading text-xl font-bold text-white">
                Hatchery Water Quality Monitoring
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-white/75">
                Continuous tank checks ensure high fry survival and vigorous
                juveniles before oxygenated transit.
              </p>

              <div className="mt-5 space-y-3.5">
                {HATCHERY_TELEMETRY.map((item) => (
                  <div key={item.metric}>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span className="text-white/90">{item.metric}</span>
                      <span className="text-[#F2A900] font-semibold">
                        {item.target}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#F2A900]"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bento Cell 2: Feed Formulation & Raw Input Screening */}
            <div className="lg:col-span-4 rounded-2xl bg-white text-[#1A1A1A] p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4332]">
                  Division B · Feed Mill QC
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-bold text-[#1A1A1A]">
                  Screened Raw Materials &amp; Nutrition Specs
                </h3>
                <p className="mt-2 text-sm text-[#1A1A1A]/75 leading-relaxed">
                  Every batch undergoes moisture content checks, mycotoxin
                  screening, and crude protein / metabolizable energy /
                  calcium-phosphorus balancing.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "Yellow Maize",
                  "Soybean Meal",
                  "Groundnut Cake",
                  "Wheat Offal",
                  "Palm Kernel Cake",
                  "Fishmeal",
                  "Bone Meal",
                  "Vitamin Premixes",
                ].map((ing) => (
                  <span
                    key={ing}
                    className="px-2.5 py-1 rounded-md bg-[#F7F6F1] border border-[#1B4332]/15 text-xs font-medium text-[#1B4332]"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Bento Cell 3: Biosecurity & Compliance */}
            <div className="md:col-span-2 lg:col-span-3 rounded-2xl bg-[#1B4332] border border-white/15 p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F2A900]">
                  Biosecurity &amp; Compliance
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-bold text-white">
                  Farm-Gate Protocols
                </h3>
                <ul className="mt-3 space-y-2 text-xs sm:text-sm text-white/85">
                  <li>• Mandatory footbaths &amp; vehicle wheel dips</li>
                  <li>• Restricted layer house &amp; hatchery entry</li>
                  <li>• Scheduled flock vaccination &amp; grading</li>
                </ul>
              </div>

              <div className="mt-5 pt-4 border-t border-white/15 grid grid-cols-2 gap-2">
                {COMPLIANCE_PILLARS.map((item) => (
                  <div
                    key={item.code}
                    title={item.label}
                    className="rounded-lg bg-white/10 px-2.5 py-2 text-center"
                  >
                    <p className="font-heading text-xs font-bold text-[#F2A900]">
                      {item.code}
                    </p>
                    <p className="text-[10px] text-white/75 leading-tight mt-0.5">
                      {item.label.split(" ")[0]} {item.label.split(" ")[1]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
