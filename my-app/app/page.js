"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function HomePage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Hero parallax & blur
  const yHero = useTransform(scrollYProgress, [0, 0.3], ["0%", "-25%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const blur = useTransform(scrollYProgress, [0, 0.4], ["blur(0px)", "blur(8px)"]);

  // Video transitions
  const videoScale = useTransform(scrollYProgress, [0.25, 0.6], [0.6, 1.15]);
  const videoOpacity = useTransform(scrollYProgress, [0.3, 0.55], [0, 1]);

  // Text transitions
  const textOpacity = useTransform(scrollYProgress, [0.45, 0.8], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.45, 0.8], [80, 0]);
  const names = ["Aryan Sharma", "Aryan Kumar", "Arpan Singh", "Utkarsh Saini"];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % names.length);
    }, 2000); // changes every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <main
      ref={containerRef}
      className="bg-black text-white overflow-x-hidden overflow-y-auto scroll-smooth relative"
    >
      {/* 🔥 Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 h-[3px] bg-yellow-400 z-[9999] shadow-[0_0_15px_#FFD700]"
        style={{ scaleX: scrollYProgress, transformOrigin: "0%" }}
      />

      {/* 🌌 Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{ y: yHero, filter: blur }}
        >
          <Image
            src="/image/Main.png"
            alt="Disaster Background"
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Atmospheric Light Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[url('/image/light-overlay.png')] bg-cover bg-center opacity-10 mix-blend-screen animate-slow-pan"></div>

        <motion.div
          style={{ opacity: heroOpacity }}
          className="text-center z-10 px-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          <h1 className="text-5xl sm:text-6xl font-bold mb-4 text-white drop-shadow-[0_0_15px_#fff]">
            Welcome to DResQ
          </h1>
          <p className="text-xl text-gray-300 drop-shadow-[0_0_10px_#fff]">
            Your Safety is Our Priority
          </p>
          <motion.a
            href="#take-action"
            className="inline-block mt-10 px-6 py-3 bg-yellow-400 text-black font-semibold rounded-full shadow-[0_0_20px_#FFD700] hover:shadow-[0_0_30px_#FFD700] transition-all duration-300 hover:scale-105 animate-pulse"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Take Action Now
          </motion.a>

        </motion.div>

        <div className="absolute inset-0 bg-black/40" />
      </section>

      {/* Smooth Transition */}
      <div className="relative h-40 bg-gradient-to-b from-black via-transparent to-black opacity-80" />

      {/* 🎥 Video Section */}
      <section className="relative flex items-center justify-center h-[160vh] overflow-hidden">
        <motion.video
          src="/videos/Dvideo.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ scale: videoScale, opacity: videoOpacity }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent z-[5]" />

        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-[10]"
          style={{ y: textY }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          <h2 className="text-5xl sm:text-6xl font-extrabold mb-4 text-yellow-400 drop-shadow-[0_0_60px_#FFD700]">
            Your Life Matters the Most
          </h2>
          <p className="text-xl sm:text-2xl text-yellow-200 max-w-3xl font-semibold drop-shadow-[0_0_40px_#FFD700]">
            We will go the extra step to protect you — so don’t worry and keep faith.
          </p>
        </motion.div>
      </section>

      {/* Transition to Quote */}
      <div className="relative h-40 bg-gradient-to-t from-black via-transparent to-black opacity-80" />

      {/* 💬 Mission Quote Section */}
      <section className="py-32 px-6 text-center bg-black/95 backdrop-blur-sm">
        <motion.p
          className="text-2xl sm:text-3xl text-gray-200 italic max-w-4xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
        >
          “In times of crisis, connection is our greatest strength. Every heartbeat counts, and together, we rise.”
        </motion.p>
      </section>

      {/* 🧭 Take Action Section */}
      <section id="take-action" className="bg-black text-white py-28 px-4">

        <div className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl font-semibold mb-2"
          >
            Take Action
          </motion.h2>
          <p className="text-gray-400 text-lg">
            Choose an option to help or request assistance
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            { href: "/donate", label: "Donate", img: "/image/Donate.png" },
            { href: "/missing", label: "Missing", img: "/image/Missing.png" },
            { href: "/sos", label: "SOS", img: "/image/Sos.png" },
            { href: "/admin", label: "Admin", img: "/image/Admin.png" },
          ].map((card, index) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ scale: 1.08, rotateY: 3 }}
              className="relative bg-gray-900/70 rounded-xl overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
            >
              <Link href={card.href}>
                <div className="relative w-full h-56 sm:h-64 overflow-hidden">
                  <Image
                    src={card.img}
                    alt={card.label}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-80 transition-all duration-500 flex flex-col justify-center items-center">
                  <h3 className="text-2xl font-semibold text-yellow-400 drop-shadow-[0_0_15px_#FFD700]">
                    {card.label}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🌟 Footer Tagline */}
      <footer className="py-12 text-center text-gray-400 text-sm tracking-wide">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1.5 }}
        >
          Every second counts. Together, we save lives. — <span className="text-yellow-400 font-semibold">DResQ</span>
        </motion.p>

        <motion.p
          className="mt-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1.5 }}
        >
          Made with ❤️ by{" "}
          <span className="text-yellow-400 font-bold">
            {names[currentIndex]}
          </span>
        </motion.p>
      </footer>



    </main>
  );
}
