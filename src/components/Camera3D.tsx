/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Sparkles, Aperture, Focus, HelpCircle } from "lucide-react";

export default function Camera3D() {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Motion values for smooth 3D tilting
  const rotateX = useSpring(0, { stiffness: 120, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 120, damping: 20 });

  // Translation values for deeper parallax layers
  const lensParallaxX = useSpring(0, { stiffness: 150, damping: 25 });
  const lensParallaxY = useSpring(0, { stiffness: 150, damping: 25 });
  const depthLayerX = useSpring(0, { stiffness: 150, damping: 30 });
  const depthLayerY = useSpring(0, { stiffness: 150, damping: 30 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative position from center (-0.5 to 0.5)
    const relX = (e.clientX - rect.left) / width - 0.5;
    const relY = (e.clientY - rect.top) / height - 0.5;

    // Tilt angle calculations (up to 15 degrees)
    rotateX.set(-relY * 30);
    rotateY.set(relX * 30);

    // Inner layers parallax shift (pixels)
    lensParallaxX.set(relX * 25);
    lensParallaxY.set(relY * 25);
    depthLayerX.set(relX * -12);
    depthLayerY.set(relY * -12);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    lensParallaxX.set(0);
    lensParallaxY.set(0);
    depthLayerX.set(0);
    depthLayerY.set(0);
  };

  return (
    <div className="relative w-full max-w-lg mx-auto flex flex-col items-center mt-12 bg-transparent select-none">
      {/* HUD Alignment Guides */}
      <div className="absolute -inset-10 border border-dashed border-white/5 rounded-full pointer-events-none flex items-center justify-center animate-spin-slow">
        <div className="w-1.5 h-1.5 bg-white/20 rounded-full absolute top-0" />
        <div className="w-1.5 h-1.5 bg-white/20 rounded-full absolute bottom-0" />
      </div>

      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={handlePointerLeave}
        className="relative w-76 sm:w-96 h-64 sm:h-80 rounded-[40px] flex items-center justify-center cursor-crosshair overflow-visible"
        style={{
          perspective: "1200px",
        }}
      >
        {/* Dynamic Shadow Backdrop */}
        <div className="absolute inset-4 rounded-[40px] bg-black/60 filter blur-3xl opacity-70 transition-all duration-500 scale-95 pointer-events-none" />

        {/* 🌟 Luxury Backside Glowing Light Animating Layers */}
        <motion.div
          animate={{
            scale: isHovered ? [1.05, 1.25, 1.05] : [1.0, 1.1, 1.0],
            opacity: isHovered ? [0.7, 0.9, 0.7] : [0.4, 0.55, 0.4],
            rotate: [0, 180, 360],
          }}
          transition={{
            scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 18, repeat: Infinity, ease: "linear" },
          }}
          className="absolute -inset-6 rounded-[45px] bg-gradient-to-tr from-white/10 via-white/[0.03] to-white/20 filter blur-[36px] pointer-events-none z-0 mix-blend-screen"
        />

        <motion.div
          animate={{
            scale: isHovered ? [1.1, 1.3, 1.1] : [1.05, 1.15, 1.05],
            opacity: isHovered ? [0.55, 0.75, 0.55] : [0.3, 0.45, 0.3],
            rotate: [360, 180, 0],
          }}
          transition={{
            scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: 5, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 25, repeat: Infinity, ease: "linear" },
          }}
          className="absolute -inset-10 rounded-full bg-gradient-to-br from-neutral-300/[0.04] via-zinc-400/[0.08] to-white/15 filter blur-[52px] pointer-events-none z-0 mix-blend-screen"
        />

        {/* Liquid Glass Outer Layer Block */}
        <motion.div
          className="relative w-full h-full rounded-[40px] border border-white/10 bg-white/[0.02] dark:bg-black/[0.2] overflow-hidden flex items-center justify-center backdrop-blur-[40px] p-8"
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
            boxShadow: isHovered
              ? "0 35px 60px rgba(0, 0, 0, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.25)"
              : "0 20px 45px rgba(0, 0, 0, 0.25), inset 0 1px 2px rgba(255, 255, 255, 0.12)",
          }}
        >
          {/* Liquid Reflection Sheen */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.12] pointer-events-none" />
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          {/* Premium Camera HUD Corner Markers */}
          <div className="absolute top-6 left-6 border-t-2 border-l-2 border-white/20 w-4 h-4 rounded-tl-xs" />
          <div className="absolute top-6 right-6 border-t-2 border-r-2 border-white/20 w-4 h-4 rounded-tr-xs" />
          <div className="absolute bottom-6 left-6 border-b-2 border-l-2 border-white/20 w-4 h-4 rounded-bl-xs" />
          <div className="absolute bottom-6 right-6 border-b-2 border-r-2 border-white/20 w-4 h-4 rounded-br-xs" />

          {/* Tiny Status Bar Info */}
          <div className="absolute top-6 left-12 font-mono text-[8px] tracking-widest text-white/50 flex items-center gap-1.5 uppercase">
            <span className="inline-block w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            LIVE LINK • FEED
          </div>
          <div className="absolute top-6 right-12 font-mono text-[8px] tracking-widest text-white/50 uppercase">
            REC 4K • 120 FPS
          </div>

          {/* Depth Plate Layer 1: Base Camera Chassis */}
          <motion.div
            style={{
              x: depthLayerX,
              y: depthLayerY,
              transformStyle: "preserve-3d",
            }}
            className="absolute w-[240px] sm:w-[300px] h-[110px] sm:h-[130px] rounded-3xl bg-gradient-to-br from-[#1c1c1f] via-[#0e0e11] to-[#050507] border border-white/10 shadow-inner flex items-center justify-between px-6 overflow-hidden"
          >
            {/* Leatherette texturing detail */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black/60 to-transparent text-[6px] text-white/20 font-mono flex flex-col justify-center p-3 select-none pointer-events-none">
              <span>ISO 100</span>
              <span>50MM</span>
              <span>F1.2</span>
            </div>

            {/* Custom branding text */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[7px] tracking-[0.25em] text-white/40 uppercase font-semibold">
              VASHU SINGH • EOS 26
            </div>
          </motion.div>

          {/* Depth Plate Layer 2: Shutter Button & Dial Wheels (Top Plate Elements) */}
          <motion.div
            style={{
              x: depthLayerX,
              y: depthLayerY,
              z: 20,
              transformStyle: "preserve-3d",
            }}
            className="absolute top-[52px] sm:top-[68px] left-[55px] sm:left-[80px] w-8 h-3 rounded-t-sm bg-gradient-to-t from-[#2a2a30] to-[#ffffff]/40 border-t border-white/20 shadow-lg pointer-events-none"
          />
          <motion.div
            style={{
              x: depthLayerX,
              y: depthLayerY,
              z: 25,
              transformStyle: "preserve-3d",
            }}
            className="absolute top-[48px] sm:top-[64px] right-[55px] sm:right-[80px] w-6 h-4 rounded-t-sm bg-gradient-to-t from-[#0e0e11] to-[#2a2a30] border-t border-white/10 shadow-lg pointer-events-none"
          />

          {/* Depth Plate Layer 3: Main Circular Lens Mount */}
          <motion.div
            className="absolute w-36 sm:w-44 h-36 sm:h-44 rounded-full bg-gradient-to-br from-[#ffffff]/30 via-neutral-900 to-black border-2 border-white/15 flex items-center justify-center p-2"
            style={{
              x: lensParallaxX,
              y: lensParallaxY,
              z: 40,
              transformStyle: "preserve-3d",
              boxShadow: "0 15px 35px rgba(0,0,0,0.6)",
            }}
          >
            {/* Silver Ridges Inside Lens */}
            <div className="w-full h-full rounded-full border border-white/20 bg-neutral-950 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[#0c0c0e] flex items-center justify-center">
                {/* Brass Aperture Ring */}
                <div className="w-[100px] sm:w-[124px] h-[100px] sm:h-[124px] rounded-full border border-amber-500/20 bg-gradient-to-br from-neutral-900 to-black flex items-center justify-center p-3">
                  {/* Concentric step rings */}
                  <div className="w-full h-full rounded-full border border-neutral-800 bg-neutral-950/90 flex items-center justify-center p-1.5 relative">
                    <div className="w-full h-full rounded-full border border-neutral-700 bg-black flex items-center justify-center overflow-hidden relative">
                      
                      {/* Aperture blades simulation via SVG */}
                      <svg className="w-full h-full absolute inset-0 text-neutral-800/80 animate-spin-slow rotate-[45deg]" viewBox="0 0 100 100">
                        <polygon points="50,0 100,50 50,100 0,50" fill="none" stroke="currentColor" strokeWidth="2.5" />
                        <line x1="50" y1="0" x2="30" y2="70" stroke="currentColor" strokeWidth="1.5" />
                        <line x1="100" y1="50" x2="30" y2="30" stroke="currentColor" strokeWidth="1.5" />
                        <line x1="50" y1="100" x2="70" y2="30" stroke="currentColor" strokeWidth="1.5" />
                        <line x1="0" y1="50" x2="70" y2="70" stroke="currentColor" strokeWidth="1.5" />
                      </svg>

                      {/* Depth Plate Layer 4: Deep Lens Glass Element */}
                      <div className="w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-gradient-to-tr from-cyan-500/20 via-indigo-500/40 to-emerald-500/20 border border-white/30 backdrop-blur-[3px] shadow-[inset_0_4px_16px_rgba(255,255,255,0.35)] relative overflow-hidden">
                        
                        {/* Shimmer glare */}
                        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/30 to-transparent rotate-[-45deg] scale-150 transform origin-top-left" />
                        
                        {/* Lens reflection spot */}
                        <div className="absolute w-2 h-2 rounded-full bg-white/70 top-2 left-3 blur-[0.5px]" />
                        <div className="absolute w-1 h-1 rounded-full bg-cyan-400/80 bottom-3 right-3 blur-[0.3px]" />
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Depth Plate Layer 5: Premium digital frame indicators & crosshair overlay */}
          <motion.div
            style={{
              x: lensParallaxX,
              y: lensParallaxY,
              z: 75,
              transformStyle: "preserve-3d",
            }}
            className="absolute w-44 sm:w-52 h-44 sm:h-52 border border-white/5 bg-transparent rounded-full pointer-events-none flex items-center justify-center"
          >
            <div className="w-[18px] border-b border-white/30 absolute left-0" />
            <div className="w-[18px] border-b border-white/30 absolute right-0" />
            <div className="h-[18px] border-l border-white/30 absolute top-0" />
            <div className="h-[18px] border-l border-white/30 absolute bottom-0" />

            {/* Inner tiny crosshair */}
            <div className="w-2 h-2 border border-white/20 rounded-full" />
          </motion.div>

          {/* Red indicator recording LED light blinking */}
          <div className="absolute bottom-6 left-12 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="font-mono text-[8px] uppercase tracking-wider text-white/50">ACTIVE GRAPHIC</span>
          </div>

          {/* Focal Distance Text */}
          <div className="absolute bottom-6 right-12 font-mono text-[8px] tracking-widest text-[#FFFFFF]/50 uppercase flex items-center gap-1">
            <Focus className="w-3 h-3 text-[#FFFFFF]/70" />
            AF [CONTINUOUS]
          </div>
        </motion.div>
      </div>

      {/* Floating 3D Lens Specs Legend Card directly below camera element */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-6 flex items-center gap-5 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-[24px]"
      >
        <div className="flex items-center gap-1.5 font-mono text-[9px] tracking-widest text-white/80 uppercase">
          <Aperture className="w-3.5 h-3.5 text-zinc-400 animate-spin-slow" />
          <span>F/1.2 LENS APERTURE</span>
        </div>
        <span className="h-3 w-[1px] bg-white/20" />
        <div className="flex items-center gap-1.5 font-mono text-[9px] tracking-widest text-white/80 uppercase">
          <Focus className="w-3.5 h-3.5 text-zinc-400" />
          <span>50MM OPTICAL FOCUS</span>
        </div>
      </motion.div>
    </div>
  );
}
