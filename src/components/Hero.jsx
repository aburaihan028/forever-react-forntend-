import React from "react";
import heroImg from "../assets/banner1.webp"; // আপনার ইমেজ পাথ

const Hero = () => {
  return (
    <section
      className="relative w-full h-[80vh] flex items-center"
      style={{
        backgroundImage: `url(${heroImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay - ইমেজ বেশি উজ্জ্বল হলে টেক্সট বুঝা যাওয়ার জন্য নিচের এই ডিভটি ব্যবহার করতে পারেন */}
      <div className="absolute inset-0 bg-black/10"></div>

      <div className="container mx-auto px-6 md:px-16 lg:px-24 xl:px-32 relative z-10">
        <div className="max-w-xl">
          {/* Left Content */}
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-[2px] bg-gray-800"></span>
            <p className="text-sm font-semibold tracking-widest text-gray-700">
              OUR BESTSELLERS
            </p>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif text-gray-900 mb-8 leading-tight">
            Latest Arrivals
          </h1>

          <div className="flex items-center gap-4 cursor-pointer group w-fit">
            <p className="text-sm font-bold text-gray-800 group-hover:tracking-widest transition-all">
              SHOP NOW
            </p>
            <span className="w-12 h-px bg-gray-800 group-hover:w-20 transition-all duration-300"></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
