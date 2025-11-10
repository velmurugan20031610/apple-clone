import React from "react";
import p1 from "../assets/iphone.jpg";
import p2 from "../assets/ipad.jpg";
import p3 from "../assets/macbook.jpg";
import p4 from "../assets/airpods.jpg";

export default function Slider() {
  const slides = [
    { id: 1, img: p1, title: "iPhone 15 Pro", desc: "Titanium. So strong. So light. So Pro." },
    { id: 2, img: p2, title: "iPad Air", desc: "Powerful, colorful, and versatile." },
    { id: 3, img: p3, title: "MacBook Pro", desc: "Supercharged by M3 chip." },
    { id: 4, img: p4, title: "AirPods Pro", desc: "Hearing reimagined." },
  ];

  return (
    <section className="bg-white py-16 overflow-hidden">
      <div className="flex gap-6 px-6 overflow-x-auto scroll-smooth snap-x snap-mandatory">
        {slides.map((s) => (
          <div
            key={s.id}
            className="min-w-[85%] sm:min-w-[45%] md:min-w-[30%] snap-center rounded-3xl shadow-md bg-gray-50 flex-shrink-0 relative"
          >
            <img
              src={s.img}
              alt={s.title}
              className="w-full h-80 object-cover rounded-3xl"
            />
            <div className="absolute inset-0 bg-black/40 rounded-3xl flex flex-col justify-center items-center text-white">
              <h2 className="text-3xl font-semibold mb-2">{s.title}</h2>
              <p className="text-sm mb-4">{s.desc}</p>
              <a href="#buy" className="px-4 py-2 bg-white text-black rounded-full hover:bg-gray-200">
                Learn more
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}