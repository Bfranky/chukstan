"use client";

import { useState } from "react";
import { FARM_CONTACT, PRODUCT_DIVISIONS } from "@/data/farmData";

interface ContactSectionProps {
  selectedProduct: string;
  onProductChange: (productId: string) => void;
  message: string;
  onMessageChange: (value: string) => void;
  submitted: boolean;
  onSubmittedChange: (submitted: boolean) => void;
}

export default function ContactSection({
  selectedProduct,
  onProductChange,
  message,
  onMessageChange,
  submitted,
  onSubmittedChange,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const productInterest = selectedProduct || PRODUCT_DIVISIONS[0].id;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onSubmittedChange(true);
  };

  const whatsappSummaryUrl = `https://wa.me/2349064228367?text=${encodeURIComponent(
    `Hello Chukstan Zenox Farm, my name is ${name || "a customer"} (${
      phone || "no phone"
    }). I am enquiring about: ${productInterest}.${
      message ? ` Details: ${message}` : ""
    }`
  )}`;

  const mailtoSummaryUrl = `mailto:${FARM_CONTACT.email}?subject=${encodeURIComponent(
    `Product Enquiry: ${productInterest} — ${name}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nPhone: ${phone}\nProduct Interest: ${productInterest}\nMessage:\n${message}`
  )}`;

  return (
    <section id="contact" className="scroll-mt-20 py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#1B4332] bg-[#F7F6F1] px-3 py-1 rounded-full">
            Get In Touch
          </span>
          <h2 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A]">
            Place an Order or Visit the Farm
          </h2>
          <p className="mt-3 text-[#1A1A1A]/75 text-base">
            Send your order enquiry below or visit us directly at Uratta Road,
            Aba, Abia State.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Contact Form */}
          <div className="bg-[#F7F6F1] rounded-xl p-6 sm:p-8 border border-[#1B4332]/12">
            {submitted ? (
              <div className="h-full flex flex-col justify-center text-center py-6">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1B4332] text-[#F2A900]">
                  <svg
                    className="w-7 h-7"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-[#1A1A1A]">
                  Enquiry Ready to Send
                </h3>
                <p className="mt-2 text-sm text-[#1A1A1A]/80 max-w-md mx-auto">
                  Thank you, <span className="font-semibold">{name}</span>. Your{" "}
                  <span className="font-semibold">{productInterest}</span>{" "}
                  enquiry is prepared. Send it straight to our dispatch desk via
                  WhatsApp or Email, or call {FARM_CONTACT.phoneDisplay}.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-md bg-[#1B4332] text-white font-semibold text-sm hover:bg-[#133124] transition-colors"
                  >
                    Send via WhatsApp
                  </a>
                  <a
                    href={mailtoSummaryUrl}
                    className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-md bg-[#F2A900] text-[#1A1A1A] font-semibold text-sm hover:bg-[#D99600] transition-colors"
                  >
                    Send via Email
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onSubmittedChange(false);
                    setName("");
                    setPhone("");
                    onMessageChange("");
                  }}
                  className="mt-5 text-xs font-medium text-[#1B4332] underline hover:text-[#133124] cursor-pointer"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#1A1A1A] mb-1.5"
                  >
                    Full Name <span className="text-[#1B4332]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Chinedu Okafor"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-[#1B4332]/20 bg-white text-[#1A1A1A] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4332]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-[#1A1A1A] mb-1.5"
                  >
                    Phone Number <span className="text-[#1B4332]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0803 123 4567"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-[#1B4332]/20 bg-white text-[#1A1A1A] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4332]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-product"
                    className="block text-sm font-medium text-[#1A1A1A] mb-1.5"
                  >
                    Product Interest
                  </label>
                  <select
                    id="contact-product"
                    value={productInterest}
                    onChange={(e) => onProductChange(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-[#1B4332]/20 bg-white text-[#1A1A1A] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4332]"
                  >
                    {PRODUCT_DIVISIONS.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.title}
                      </option>
                    ))}
                    <option value="Mixed / Bulk Supply">
                      Mixed / Bulk Supply
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#1A1A1A] mb-1.5"
                  >
                    Message &amp; Quantity
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => onMessageChange(e.target.value)}
                    placeholder="Tell us the quantity you need (e.g. 50 crates of large eggs, 20 bags of layer mash, 2,000 catfish juveniles) and preferred pickup or delivery location."
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#1B4332]/20 bg-white text-[#1A1A1A] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4332]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] px-6 rounded-md bg-[#F2A900] text-[#1A1A1A] font-semibold text-base hover:bg-[#D99600] transition-colors shadow-xs cursor-pointer"
                >
                  Send Enquiry
                </button>
              </form>
            )}
          </div>

          {/* Google Maps Embed + Direct Info */}
          <div className="flex flex-col rounded-xl overflow-hidden border border-[#1B4332]/12 bg-[#F7F6F1]">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[340px] w-full bg-[#e8e6df]">
              <iframe
                title="Chukstan Zenox Farm Location — Uratta Road, Aba, Abia State"
                src="https://www.google.com/maps?q=Uratta+Road,+Aba,+Abia+State,+Nigeria&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[300px] sm:min-h-[340px] border-0"
                allowFullScreen
              />
            </div>

            <div className="p-5 sm:p-6 bg-white border-t border-[#1B4332]/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="font-heading font-semibold text-[#1B4332]">
                  Address
                </p>
                <p className="mt-1 text-[#1A1A1A]/80">{FARM_CONTACT.address}</p>
              </div>
              <div>
                <p className="font-heading font-semibold text-[#1B4332]">
                  Phone
                </p>
                <a
                  href={FARM_CONTACT.phoneHref}
                  className="mt-1 inline-block text-[#1A1A1A]/80 hover:text-[#1B4332] font-medium"
                >
                  {FARM_CONTACT.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="font-heading font-semibold text-[#1B4332]">
                  Email
                </p>
                <a
                  href={FARM_CONTACT.emailHref}
                  className="mt-1 inline-block text-[#1A1A1A]/80 hover:text-[#1B4332] break-all"
                >
                  {FARM_CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
