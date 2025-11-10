import React from "react";
import heroImg from "../assets/download.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex items-center justify-center h-[650px] bg-black overflow-hidden"
    >
      {/* Background image */}
      <img
        src={heroImg}
        alt="iPhone 15"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6">
        <h1 className="text-5xl sm:text-6xl font-semibold mb-4">
          iPhone 15
        </h1>
        <p className="text-lg sm:text-xl mb-6 text-gray-200">
          A magical experience with Dynamic Island.
        </p>
        <div className="flex justify-center gap-5">
          <a
            href="#buy"
            className="px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition"
          >
            Buy
          </a>
          <a
            href="#learn"
            className="px-6 py-3 border border-white text-white font-medium rounded-full hover:bg-white/10 transition"
          >
            Learn more
          </a>
        </div>
      </div>
    </section>
  );
}
