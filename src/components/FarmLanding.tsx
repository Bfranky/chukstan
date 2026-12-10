"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutAndStats from "@/components/AboutAndStats";
import ProductsSection from "@/components/ProductsSection";
import ValueAndOrderSections from "@/components/ValueAndOrderSections";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { PRODUCT_DIVISIONS } from "@/data/farmData";

export default function FarmLanding() {
  const [selectedProduct, setSelectedProduct] = useState(
    PRODUCT_DIVISIONS[0].id
  );
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleEnquire = (productId: string) => {
    setSelectedProduct(productId);
    setFormSubmitted(false);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutAndStats />
        <ProductsSection onEnquire={handleEnquire} />
        <ValueAndOrderSections />
        <ContactSection
          selectedProduct={selectedProduct}
          onProductChange={(productId) => {
            setSelectedProduct(productId);
            setFormSubmitted(false);
          }}
          submitted={formSubmitted}
          onSubmittedChange={setFormSubmitted}
        />
      </main>
      <Footer />
    </div>
  );
}
