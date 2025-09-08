import React, { useState } from "react";
import Header from "@/components/Header";
import Hero from "../components/Hero";
import Products from "../components/Products";
import WhyItMatters from "../components/WhyItMatters";
import HowToStart from "../components/HowToStart";
import VoiceBotDemo from "../components/VoiceBotDemo";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Imprint from "@/components/Imprint";
import Datenschutz from "@/components/Datenschutz";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col font-sans antialiased">
      <Header
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      <main className="flex-grow">
        <Hero />
        <Products />
        <WhyItMatters />
        <HowToStart />
        <VoiceBotDemo />
        <Contact />
        <div id="imprint-modal" style={{ display: 'none' }}>
          <Imprint />
        </div>
        <Datenschutz />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}