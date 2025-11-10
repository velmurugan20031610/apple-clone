import React from "react";

export default function Products() {
  const products = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      image: "/src/assets/iphone2.jpg",
      link: "#",
    },
    {
      id: 2,
      name: "MacBook Air",
      image: "/src/assets/macbook.jpg",
      link: "#",
    },
    {
      id: 3,
      name: "iPad Pro",
      image: "/src/assets/ipad.jpg",
      link: "#",
    },
    {
      id: 4,
      name: "Apple Watch",
      image: "/src/assets/Apple watch.jpg",
      link: "#",
    },
    {
      id: 5,
      name: "AirPods Pro",
      image: "/src/assets/airpods.jpg",
      link: "#",
    },
    {
      id: 6,
      name: "HomePod",
      image: "/src/assets/homepod.jpg",
      link: "#",
    },
  ];

  return (
    <section id="products" className="bg-gray-50 py-16 px-6">
      <h2 className="text-3xl font-semibold text-center mb-10 text-gray-800">
        Our Products
      </h2>

      {/* ✅ Responsive Grid — 2x2 on mobile, 3x3 on larger */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition transform hover:-translate-y-1 overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-52 object-cover"
            />
            <div className="p-4 text-center">
              <h3 className="text-lg font-medium text-gray-800">
                {product.name}
              </h3>
              <a
                href={product.link}
                className="inline-block mt-2 text-appleBlue hover:underline"
              >
                Learn more
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
