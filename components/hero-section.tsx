"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { RiMessage2Line } from "react-icons/ri";

export default function HeroSection() {
  const canvasRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const particleCount = window.innerWidth < 768 ? 400 : 900;

    const clusters = [
      { x: window.innerWidth * 0.37, y: window.innerHeight * 0.32, spread: 195 },
      { x: window.innerWidth * 0.74, y: window.innerHeight * 0.22, spread: 135 },
      { x: window.innerWidth * 0.3, y: window.innerHeight * 0.7, spread: 150 },
    ];

    const FORMING_DURATION = 6000;
    const HOLDING_DURATION = 4000;
    const DECOMPOSING_DURATION = 6000;
    const HOLDING_DECOMPOSING_DURATION = 4000;

    let phase = "forming";
    let phaseStartTime = performance.now();
    let currentClusterIndex = 0;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      const cluster = clusters[currentClusterIndex];
      const angle = Math.random() * 2 * Math.PI;
      const r = Math.random() * cluster.spread;
      const tx = cluster.x + Math.cos(angle) * r;
      const ty = cluster.y + Math.sin(angle) * r;

      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        startX: 0,
        startY: 0,
        tx,
        ty,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.7 + 0.3,
        driftAngle: Math.random() * 2 * Math.PI,
        driftMagnitude: Math.random() * 0.15 + 0.05,
        progress: 0,
      });
    }

    const lerp = (a, b, t) => a + (b - a) * t;

    function updateTargets(newPhase) {
      if (newPhase === "forming") {
        const cluster = clusters[currentClusterIndex];
        particles.forEach((p) => {
          p.startX = p.x;
          p.startY = p.y;
          const angle = Math.random() * 2 * Math.PI;
          const r = Math.random() * cluster.spread;
          p.tx = cluster.x + Math.cos(angle) * r;
          p.ty = cluster.y + Math.sin(angle) * r;
          p.progress = 0;
        });
      } else if (newPhase === "decomposing") {
        particles.forEach((p) => {
          p.startX = p.x;
          p.startY = p.y;
          p.tx = Math.random() * canvas.width;
          p.ty = Math.random() * canvas.height;
          p.progress = 0;
        });
      }
    }

    updateTargets("forming");

    function animate() {
      const now = performance.now();

      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const elapsed = now - phaseStartTime;

      if (phase === "forming" && elapsed >= FORMING_DURATION) {
        phase = "holding";
        phaseStartTime = now;
      } else if (phase === "holding" && elapsed >= HOLDING_DURATION) {
        phase = "decomposing";
        phaseStartTime = now;
        updateTargets("decomposing");
      } else if (phase === "decomposing" && elapsed >= DECOMPOSING_DURATION) {
        phase = "holdingDecomposed";
        phaseStartTime = now;
      } else if (phase === "holdingDecomposed" && elapsed >= HOLDING_DECOMPOSING_DURATION) {
        currentClusterIndex = (currentClusterIndex + 1) % clusters.length;
        phase = "forming";
        phaseStartTime = now;
        updateTargets("forming");
      }

      let t = 1;
      if (phase === "forming" || phase === "decomposing") {
        t = Math.min(elapsed / (phase === "forming" ? FORMING_DURATION : DECOMPOSING_DURATION), 1);
        t = t * (2 - t);
      }

      particles.forEach((p) => {
        p.x = lerp(p.startX, p.tx, t);
        p.y = lerp(p.startY, p.ty, t);

        const driftX = Math.cos(p.driftAngle + now / 2000) * p.driftMagnitude;
        const driftY = Math.sin(p.driftAngle + now / 1800) * p.driftMagnitude;

        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(p.x + driftX, p.y + driftY, p.size, p.size);
        ctx.globalAlpha = 1.0;
      });

      requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-black">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0"
        style={{ background: "linear-gradient(135deg, #000000 0%, #0a0a0a 100%)" }}
      />

      {/* DESKTOP VIEW */}
      <div className="hidden md:flex relative z-10 flex-col md:flex-row min-h-screen max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 pt-24 mt-1">
        {/* LEFT */}
        <div className="flex flex-col justify-center w-full md:w-7/12 lg:w-6/12 mb-10 md:mb-0">
          <div className="flex items-center space-x-2 text-sm mb-6 px-2 md:px-0">
            <span className="text-orange-400 text-lg">🔥</span>
            <span className="text-gray-300">Grok-4 is now on Trae, Start building -</span>
            <a href="http://localhost:3000/#" className="text-green-400 hover:underline">
              Explore now
            </a>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[50px] leading-tight font-medium text-gray-350">
            The Real AI Engineer
          </h1>
          <div className="h-3"></div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-300 leading-snug">
            Collaborate with<br />Intelligence
          </h2>
        </div>

        {/* RIGHT */}
        <div className="w-full md:w-5/12 lg:w-6/12 flex flex-col justify-center items-start px-2 md:px-0">
          <span className="text-white text-xl sm:text-2xl mb-3 leading-snug">
            Understand Execute Deliver.
          </span>

          <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-7">
            TRAE is your 10x AI Engineer who can independently build<br />software solutions for you.
          </p>

          <div className="flex space-x-3 mb-5">
            <button className="px-6 py-3 bg-green-500 text-black font-semibold rounded-md text-base sm:text-lg hover:bg-green-600 transition-all">
              Download TRAE
            </button>
            <button className="px-6 py-3 border border-gray-600 text-white font-semibold rounded-md text-base sm:text-lg hover:bg-gray-800 transition-all">
              Get SOLO Code
            </button>
          </div>

          <a
            href="http://localhost:3000/#"
            className="text-gray-400 hover:text-green-400 underline text-base sm:text-lg transition-colors"
          >
            All Downloads →
          </a>
        </div>
      </div>

      
      {/* MOBILE VIEW */}
  <div className="block md:hidden relative z-10 flex flex-col min-h-screen">
    {/* SECTION 1: Navbar */}
    <div className="flex flex-col justify-center w-full md:w-7/12 lg:w-6/12 mb-2 md:mb-0">
    
          <div className="flex justify-between items-center w-full ml-3">
            <RiMessage2Line style={{ color: '#00ff84', fontSize: '34px', textAlign:'center' }} className="text-xl text-white" />
          </div>
          <br />
          <div className="flex items-center space-x-2 text-sm mb-6 px-2 md:px-0">
            
            <a href="http://localhost:3000/#" className="text-green-400 hover:underline">
              Explore now 
            </a>
          </div>

          
        </div>
    
    {menuOpen && (
      <div className="bg-black text-white p-4 space-y-2 text-left">
        <a href="http://localhost:3000/#" className="block hover:text-green-400">Explore Now</a>
        <a href="#" className="block hover:text-green-400">Download TRAE</a>
        <a href="#" className="block hover:text-green-400">Get SOLO Code</a>
        <a href="http://localhost:3000/#" className="block hover:text-green-400">All Downloads →</a>
      </div>
    )}

    {/* SECTION 2: Top text */}
    <div className="mt-0.5 px-4 text-left">
      <h1 className="text-white font-semibold text-6xl">TRAE</h1>
      <h2 className="text-gray-500 font-semibold text-4xl mt-2">Collaborate with</h2>
      <h2 className="text-gray-500 font-semibold text-5xl">Intelligence</h2>
    </div>

    {/* SECTION 3: Empty */}
    {/* <div className="flex-1"></div> */}

    {/* SECTION 4: Bottom text + buttons */}
    <div className="p-6 text-left mt-30">
      <span className="text-white text-xl mb-3 block">Understand Execute Deliver.</span>
      <p className="text-gray-300 text-base mb-5">
        TRAE is your 10x AI Engineer who can independently build<br />software solutions for you.
      </p>
      <div className="flex space-x-3 mb-5">
         <button className="px-2 py-0.5 bg-green-500 text-black font-semibold text-sm hover:bg-green-600 transition-all">
            Download TRAE
        </button>


        <button className="px-2 py-1 border border-gray-600 text-white font-semibold  hover:bg-gray-800 transition-all">
          Get SOLO Code
        </button>
      </div>
      <a
        href="http://localhost:3000/#"
        className="text-gray-400 hover:text-green-400 underline text-sm transition-colors"
      >
        All Downloads →
      </a>
    </div>
  </div>

    </section>
  );
}
