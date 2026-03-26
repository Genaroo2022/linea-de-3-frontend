import React from "react";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import Manifesto from "@/components/landing/Manifesto";
import Barbers from "@/components/landing/Barbers";
import Gallery from "@/components/landing/Gallery";
import Booking from "@/components/landing/Booking";
import Footer from "@/components/landing/Footer";

export default function Landing() {
  return (
    <div className="bg-pitch-graphite min-h-screen overflow-x-hidden">
      {/* Sideline rules */}
      <div className="fixed top-0 left-0 w-px h-full bg-stadium-grass/8 z-50 pointer-events-none" />
      <div className="fixed top-0 right-0 w-px h-full bg-stadium-grass/8 z-50 pointer-events-none" />

      <Navbar />
      <Hero />
      <Services />
      <Manifesto />
      <Barbers />
      <Gallery />
      <Booking />
      <Footer />
    </div>
  );
}