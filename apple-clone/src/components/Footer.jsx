import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 text-sm py-10 px-6">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-semibold mb-3">Shop and Learn</h3>
          <ul className="space-y-1">
            <li><a href="#">Store</a></li>
            <li><a href="#">Mac</a></li>
            <li><a href="#">iPad</a></li>
            <li><a href="#">iPhone</a></li>
            <li><a href="#">Watch</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Services</h3>
          <ul className="space-y-1">
            <li><a href="#">Apple Music</a></li>
            <li><a href="#">Apple TV+</a></li>
            <li><a href="#">iCloud</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Apple Store</h3>
          <ul className="space-y-1">
            <li><a href="#">Find a Store</a></li>
            <li><a href="#">Order Status</a></li>
            <li><a href="#">Financing</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">About Apple</h3>
          <ul className="space-y-1">
            <li><a href="#">Newsroom</a></li>
            <li><a href="#">Investors</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
      </div>
      <p className="text-center text-gray-500 text-xs mt-8">
        © 2025 Apple Clone. All rights reserved.
      </p>
    </footer>
  );
}
