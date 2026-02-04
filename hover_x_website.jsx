import React from "react";

export default function HoverXWebsite() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-6 bg-gradient-to-b from-blue-900 via-red-900 to-black">
        <h1 className="text-6xl font-extrabold mb-4 text-red-600">HoverX</h1>
        <p className="text-xl mb-6 text-blue-300">The Future of Hoverboarding</p>
        <button className="bg-blue-600 hover:bg-red-600 px-8 py-3 rounded-2xl text-lg font-semibold shadow-[0_0_20px_#00f]">
          Shop Now
        </button>
      </section>

      {/* About Section */}
      <section className="py-20 px-8 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-6 text-blue-400">About HoverX</h2>
        <p className="text-gray-300 text-lg">
          HoverX creates high-performance hoverboards designed for speed, safety, and style. Our mission is to give riders the smoothest and most exciting experience possible.
        </p>
      </section>

      {/* Features */}
      <section className="py-20 px-8 bg-gray-900">
        <h2 className="text-4xl font-bold text-center mb-12 text-red-500">Why Choose HoverX?</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-black p-6 rounded-2xl shadow-[0_0_15px_#00f]">
            <h3 className="text-2xl font-semibold mb-2 text-blue-400">Fast & Powerful</h3>
            <p className="text-gray-300">High-torque motors for smooth acceleration.</p>
          </div>
          <div className="bg-black p-6 rounded-2xl shadow-[0_0_15px_#f00]">
            <h3 className="text-2xl font-semibold mb-2 text-red-400">Safe Riding</h3>
            <p className="text-gray-300">Advanced balance technology and battery protection.</p>
          </div>
          <div className="bg-black p-6 rounded-2xl shadow-[0_0_15px_#0ff]">
            <h3 className="text-2xl font-semibold mb-2 text-cyan-400">Cool Designs</h3>
            <p className="text-gray-300">Sleek styles with LED lighting options.</p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-12 text-blue-400">Our Hoverboards</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {["Classic", "Mountain", "Constellation", "Sports", "Sunset", "Dragon"].map((name) => (
            <div key={name} className="bg-gray-900 p-6 rounded-2xl text-center shadow-[0_0_20px_#0ff]">
              <h3 className="text-2xl font-semibold mb-2 text-red-500">HoverX {name}</h3>
              <p className="text-gray-300">Unique design with premium performance.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 px-8 bg-black text-center">
        <h2 className="text-4xl font-bold mb-6 text-red-500">Contact Us</h2>
        <p className="text-lg text-gray-300">Phone: 1 416-988-1937</p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-10 text-center">
        <p className="text-gray-400">© 2026 HoverX. All rights reserved.</p>
      </footer>
    </div>
  );
}
