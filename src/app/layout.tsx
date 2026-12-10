import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Chukstan Zenox Farm | Table Eggs, Animal Feed, Catfish Fingerlings & Poultry Equipment — Aba",
  description:
    "Integrated livestock, aquaculture & agro-input enterprise at Uratta Road, Aba, Abia State. Fresh table eggs, compounded animal feed, African catfish fingerlings, and poultry equipment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#1A1A1A] font-sans">
        {children}
      </body>
    </html>
  );
}
