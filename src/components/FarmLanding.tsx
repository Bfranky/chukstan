"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutAndStats from "@/components/AboutAndStats";
import ProductsSection from "@/components/ProductsSection";
import AgrotechHub from "@/components/AgrotechHub";
import ValueAndOrderSections from "@/components/ValueAndOrderSections";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { PRODUCT_DIVISIONS } from "@/data/farmData";

export default function FarmLanding() {
  const [selectedProduct, setSelectedProduct] = useState(
    PRODUCT_DIVISIONS[0].id
  );
  const [contactMessage, setContactMessage] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const scrollToContact = () => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleEnquire = (productId: string) => {
    setSelectedProduct(productId);
    setFormSubmitted(false);
    scrollToContact();
  };

  const handleApplyPlan = (productId: string, summaryMessage: string) => {
    setSelectedProduct(productId);
    setContactMessage(summaryMessage);
    setFormSubmitted(false);
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutAndStats />
        <ProductsSection onEnquire={handleEnquire} />
        <AgrotechHub onApplyPlan={handleApplyPlan} />
        <ValueAndOrderSections />
        <ContactSection
          selectedProduct={selectedProduct}
          onProductChange={(productId) => {
            setSelectedProduct(productId);
            setFormSubmitted(false);
          }}
          message={contactMessage}
          onMessageChange={setContactMessage}
          submitted={formSubmitted}
          onSubmittedChange={setFormSubmitted}
        />
      </main>
      <Footer />
    </div>
  );
}
