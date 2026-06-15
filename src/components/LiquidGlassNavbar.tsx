import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "motion/react";
import { 
  Home, 
  Search, 
  Users, 
  LifeBuoy, 
  Sliders, 
  Eye, 
  Zap, 
  Activity, 
  Sparkles, 
  RefreshCw, 
  Flame, 
  Waves,
  Sun,
  Maximize2,
  X
} from "lucide-react";

// Types for the nav bar items
export interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  color: string;
  glowColor: string;
  tagline: string;
}

// Defining 4 custom items (Home, Search, People, Support)
const NAV_ITEMS: NavItem[] = [
  { 
    id: "home", 
    label: "Home", 
    icon: Home, 
    color: "rgb(59, 130, 246)", // Sapphire Blue
    glowColor: "rgba(59, 130, 246, 0.45)",
    tagline: "Return to Core Sandbox Workspace"
  },
  { 
    id: "search", 
    label: "Search", 
    icon: Search, 
    color: "rgb(245, 158, 11)", // Amber Gold
    glowColor: "rgba(245, 158, 11, 0.45)",
    tagline: "Elastic Pattern Global Querying" 
  },
  { 
    id: "people", 
    label: "People", 
    icon: Users, 
    color: "rgb(139, 92, 246)", // Violet Amethyst
    glowColor: "rgba(139, 92, 246, 0.45)",
    tagline: "Roster Co-Presence Matrix"
  },
  { 
    id: "support", 
    label: "Support", 
    icon: LifeBuoy, 
    color: "rgb(16, 185, 129)", // Emerald Mint
    glowColor: "rgba(16, 185, 129, 0.45)",
    tagline: "12-Hour Direct Support Protocol"
  }
];

// Audio tone generator for premium simulated haptic audio click
const playHapticSound = (frequency: number, duration: number, type: string) => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    if (type === "click") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    } else if (type === "success") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
      osc.frequency.setValueAtTime(frequency * 1.5, audioCtx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    }
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    // Audio Context not started or blocked by browser policies
  }
};

export default function LiquidGlassNavbar() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [previousActiveTab, setPreviousActiveTab] = useState<string>("home");
  const [isLabOpen, setIsLabOpen] = useState<boolean>(false);
  
  // Custom interactive control states (iOS 26 Studio Parameters)
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1); // 1 = normal, < 1 = slow mo
  const [stiffness, setStiffness] = useState<number>(320);
  const [damping, setDamping] = useState<number>(26);
  const [glassThickness, setGlassThickness] = useState<number>(5); // mm
  const [lightAngle, setLightAngle] = useState<number>(145); // Degrees
  const [showRipples, setShowRipples] = useState<boolean>(true);
  const [is120FPS, setIs120FPS] = useState<boolean>(true);
  const [hapticLogs, setHapticLogs] = useState<{ id: string; time: string; text: string; strength: string }[]>([]);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number; color: string }[]>([]);
  
  // Mouse coordinates on the liquid dock for real-time specular lighting shift
  const dockRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Smooth springs for coordinate shifts (simulating refractive index response)
  const tiltSpringX = useSpring(mouseX, { stiffness: 80, damping: 15 });
  const tiltSpringY = useSpring(mouseY, { stiffness: 80, damping: 15 });
  
  // Light position calculations mapping coordinates to skew and gradient shifts
  const reflectionX = useTransform(tiltSpringX, [-150, 150], ["30%", "70%"]);
  const reflectionY = useTransform(tiltSpringY, [-40, 40], ["10%", "90%"]);
  const refractionSkewX = useTransform(tiltSpringX, [-150, 150], [-3, 3]);
  const refractionSkewY = useTransform(tiltSpringY, [-40, 40], [-1.5, 1.5]);

  // Log simulation events
  const addHapticLog = (text: string, strength: string) => {
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}:${now.getSeconds().toString().padStart(2, "0")}.${(now.getMilliseconds() / 10).toFixed(0).padStart(2, "0")}`;
    const logId = Math.random().toString();
    setHapticLogs(prev => [
      { id: logId, time: timeStr, text, strength },
      ...prev.slice(0, 11)
    ]);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dockRef.current) return;
    const rect = dockRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative position from center of the dock
    const localX = e.clientX - rect.left - width / 2;
    const localY = e.clientY - rect.top - height / 2;
    
    mouseX.set(localX);
    mouseY.set(localY);
  };

  const handleMouseLeave = () => {
    // Slowly reset reflection to standard point
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleTabClick = (tabId: string, item: NavItem, e: React.MouseEvent<HTMLButtonElement>) => {
    if (tabId === activeTab) {
      // Secondary tap trigger - haptic bounce
      addHapticLog(`Double-tap registered of ${item.label}. Internal alignment bounce executed.`, "Mild Elastic [8ms]");
      playHapticSound(280, 0.05, "click");
      return;
    }
    
    setPreviousActiveTab(activeTab);
    setActiveTab(tabId);
    
    // Create ripple at coordinates
    const buttonElement = e.currentTarget;
    const rect = buttonElement.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = {
      id: Date.now(),
      x,
      y,
      color: item.color
    };
    
    if (showRipples) {
      setRipples(prev => [...prev, newRipple]);
      setTimeout(() => {
        setRipples(prev => prev.filter(r => r.id !== newRipple.id));
      }, 1000);
    }
    
    // Log professional Apple-styled simulated taptic engine response
    const stiffnessLabel = stiffness > 400 ? "Rigid Quartz" : stiffness < 200 ? "Liquid Float" : "Standard iOS iOS 26 Elastic";
    addHapticLog(`Switched from ${previousActiveTab.toUpperCase()} to ${tabId.toUpperCase()}. Action simulated via ${stiffnessLabel} Spring Engine.`, "Heavy Specular [18ms]");
    playHapticSound(330, 0.12, "success");
    
    // Custom page scrolling / actions inside app sandbox mapped to section selectors
    const sectionMap: Record<string, string> = {
      home: "hero",
      search: "portfolio",
      people: "testimonials",
      support: "contact"
    };
    const targetId = sectionMap[tabId] || tabId;
    const sectionEl = document.getElementById(targetId);
    if (sectionEl) {
      const offset = 80;
      const pos = sectionEl.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: pos, behavior: "smooth" });
    }
  };

  // Determine item index to understand if moving left or right (to stretch the capsule accordingly)
  const getIndex = (id: string) => NAV_ITEMS.findIndex(item => item.id === id);
  const activeIndex = getIndex(activeTab);
  const previousIndex = getIndex(previousActiveTab);
  const isMovingRight = activeIndex > previousIndex;
  
  // Custom Framer Motion spring config variables
  const springConfig = {
    type: "spring" as const,
    stiffness: stiffness,
    damping: damping,
    mass: speedMultiplier === 1 ? 1 : 1 / speedMultiplier
  };

  return (
    <>
      {/* 🌟 PERSISTENT FLOATING BOTTOM NAV BAR */}
      <div 
        id="persistent-bottom-nav"
        className="fixed bottom-6 left-0 right-0 z-50 flex justify-center pointer-events-none px-4"
      >
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, type: "spring", stiffness: 200, damping: 25 }}
          className="pointer-events-auto relative group/dock"
        >
          {/* 3D Glass Shadow Casting */}
          <div 
            className="absolute -inset-1.5 rounded-[28px] opacity-25 filter blur-lg transition-all duration-500 group-hover/dock:opacity-35 pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(0,0,0,0.4) 0%, transparent 100%)",
              transform: `translateY(${5 + glassThickness / 2}px) scale(0.98)`
            }}
          />
          
          {/* Multi-layered specular bottom lighting reflection */}
          <div 
            className="absolute -inset-0.5 rounded-[26px] pointer-events-none opacity-40 mix-blend-overlay"
            style={{
              background: `linear-gradient(${lightAngle}deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 50%, rgba(0,0,0,0.3) 100%)`
            }}
          />

          {/* Actual liquid docking container */}
          <div
            ref={dockRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative flex items-center gap-1.5 px-3 py-2.5 rounded-[24px] border border-white/20 bg-white/10 dark:bg-black/20 overflow-hidden box-border"
            style={{
              backdropFilter: `blur(${16 + glassThickness * 3}px)`,
              WebkitBackdropFilter: `blur(${16 + glassThickness * 3}px)`,
              boxShadow: `
                0 10px 40px -10px rgba(0, 0, 0, 0.15),
                inset 0 1px 0 0 rgba(255, 255, 255, ${0.15 + glassThickness * 0.05}),
                inset 0 -1px 2px 0 rgba(0, 0, 0, 0.1)
              `
            }}
          >
            {/* Dynamic Simulated Refraction Light Sheen Overlay */}
            <motion.div
              className="absolute inset-0 pointer-events-none mix-blend-color-dodge z-0 opacity-20"
              style={{
                background: "radial-gradient(circle at center, rgba(255,255,255,0.8) 0%, transparent 80%)",
                left: reflectionX,
                top: reflectionY,
                transform: "translate(-50%, -50%)"
              }}
            />

            {/* Specular Edge Caustic */}
            <div 
              className="absolute inset-0 border border-white/5 bg-gradient-to-tr from-transparent via-white/5 to-transparent rounded-[24px] pointer-events-none mix-blend-screen" 
            />

            {/* Real-time moving active background highlight capsule (morphs on transitions) */}
            <div className="absolute inset-y-2.5 left-3 right-3 pointer-events-none z-10 flex">
              <motion.div
                layoutId="floatingActivePill"
                transition={springConfig}
                className="h-full rounded-[16px] relative"
                style={{
                  width: `${100 / NAV_ITEMS.length}%`,
                  left: `${(activeIndex / NAV_ITEMS.length) * 100}%`,
                  backgroundColor: "rgba(255, 255, 255, 0.12)",
                  boxShadow: `
                    0 2px 8px -1px rgba(0, 0, 0, 0.05),
                    inset 0 1px 0 0 rgba(255, 255, 255, 0.25)
                  `
                }}
              >
                {/* Simulated Glass Liquid refraction light glow matching current icon */}
                <motion.div
                  className="absolute -inset-1.5 rounded-[18px] opacity-50 blur-sm pointer-events-none"
                  style={{
                    backgroundColor: NAV_ITEMS[activeIndex].glowColor
                  }}
                  animate={{
                    opacity: [0.35, 0.55, 0.35]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>
            </div>

            {/* Individual Action Buttons */}
            {NAV_ITEMS.map((item, idx) => {
              const IconComponent = item.icon;
              const isSelected = item.id === activeTab;
              
              return (
                <button
                  key={item.id}
                  id={`nav-btn-${item.id}`}
                  onClick={(e) => handleTabClick(item.id, item, e)}
                  className="relative z-20 flex flex-col items-center justify-center w-14 h-11 rounded-[16px] group transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-white/30"
                >
                  {/* Local Tap Ripple Visual Array Container */}
                  {isSelected && (
                    <AnimatePresence>
                      {ripples.map((ripple) => (
                        <motion.span
                          key={ripple.id}
                          className="absolute rounded-full pointer-events-none z-0"
                          style={{
                            left: ripple.x,
                            top: ripple.y,
                            backgroundColor: item.color,
                            width: 12,
                            height: 12,
                            x: "-50%",
                            y: "-50%"
                          }}
                          initial={{ scale: 0.5, opacity: 0.6, filter: "blur(0px)" }}
                          animate={{ scale: 6.5, opacity: 0, filter: "blur(6px)" }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.8 * speedMultiplier, ease: "easeOut" }}
                        />
                      ))}
                    </AnimatePresence>
                  )}

                  {/* Microinteraction-driven Icon Container with Elastic squash-and-stretch */}
                  <motion.div
                    animate={isSelected ? {
                      scale: [1, 0.82, 1.25, 0.94, 1.05, 1],
                      y: [0, 2, -5, 1, -1, 0],
                      skewX: isMovingRight ? [0, 4, -4, 0] : [0, -4, 4, 0]
                    } : {
                      scale: 1,
                      y: 0,
                      skewX: 0
                    }}
                    transition={{
                      duration: 0.65 * speedMultiplier,
                      ease: "easeInOut"
                    }}
                    className={`relative z-10 transition-colors duration-300 ${
                      isSelected 
                        ? "text-black dark:text-white" 
                        : "text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
                    }`}
                  >
                    <IconComponent className="w-[18px] h-[18px] stroke-[2.2]" />
                    
                    {/* Inner Dynamic Dot indicator */}
                    {isSelected && (
                      <motion.span 
                        layoutId="activeIndicatorDot"
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                        style={{ backgroundColor: item.color }}
                        transition={springConfig}
                      />
                    )}
                  </motion.div>
                </button>
              );
            })}

            {/* Vertical glass spacer divider */}
            <span className="h-5 w-[1px] bg-white/10 dark:bg-white/5 z-20 self-center" />

            {/* Expand presentation lab floating trigger */}
            <button
              onClick={() => {
                setIsLabOpen(true);
                addHapticLog("Opened iOS 26 Studio Macro Presentation Lab. Glass refractive environment mounted.", "System Alert [25ms]");
                playHapticSound(520, 0.2, "success");
              }}
              className="relative z-20 flex items-center justify-center w-10 h-11 rounded-[16px] text-zinc-500 hover:text-blue-500 hover:bg-white/5 transition-all duration-300 cursor-pointer focus:outline-none"
              title="Open iOS 26 Presentation Lab"
            >
              <Sliders className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* 🔮 CINEMATIC ULTRA-REALISTIC PRESENTATION LAB & MACRO GLASS VIEW (FULL VIEWPORT) */}
      <AnimatePresence>
        {isLabOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-neutral-900/40 backdrop-blur-3xl flex items-center justify-center p-4 md:p-6"
          >
            {/* White clean interface studio box as requested by user */}
            <motion.div
              initial={{ scale: 0.95, y: 30, rotateX: 2 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.95, y: 30, rotateX: 2 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="relative w-full max-w-6xl rounded-[36px] bg-white text-neutral-900 border border-neutral-100 shadow-2xl glass-panel-light overflow-hidden flex flex-col md:flex-row min-h-[80vh] md:min-h-[600px]"
              style={{
                boxShadow: "0 50px 100px -20px rgba(0,0,0,0.12), 0 30px 60px -30px rgba(0,0,0,0.15)"
              }}
            >
              {/* Studio Left Window: Realistic Macro Close Up Visual Stage (Clean White Backdrop) */}
              <div className="flex-1 bg-gradient-to-b from-neutral-50 via-neutral-100/40 to-neutral-50 relative p-8 flex flex-col justify-between overflow-hidden border-b md:border-b-0 md:border-r border-neutral-100 min-h-[380px] md:min-h-0">
                {/* Subtle cinematic gradient mesh backgrounds */}
                <div className="absolute inset-0 pointer-events-none z-0">
                  <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[140%] opacity-40" 
                    style={{
                      background: `radial-gradient(circle at 45% 45%, rgba(255,255,255,0.95) 0%, rgba(240,240,245,0.7) 35%, rgba(220,225,235,0.3) 70%, transparent 100%)`
                    }}
                  />
                  {/* Custom speculative dynamic light shadow */}
                  <motion.div 
                    animate={{
                      background: [
                        "radial-gradient(circle at 30% 20%, rgba(59,130,246,0.06) 0%, transparent 60%)",
                        "radial-gradient(circle at 70% 30%, rgba(139,92,246,0.06) 0%, transparent 60%)",
                        "radial-gradient(circle at 50% 80%, rgba(16,185,129,0.06) 0%, transparent 60%)",
                        "radial-gradient(circle at 30% 20%, rgba(59,130,246,0.06) 0%, transparent 60%)",
                      ]
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0"
                  />
                </div>

                {/* Left Window Header */}
                <div className="relative z-10 flex justify-between items-start">
                  <div>
                    <span className="font-mono text-[9px] font-extrabold tracking-widest text-zinc-400 uppercase bg-zinc-200/50 px-2.5 py-1 rounded-full">
                      iOS 26 Liquid Optics Real-Time Simulator
                    </span>
                    <h2 className="font-display font-black text-3xl tracking-tight text-neutral-900 mt-2">
                      Macro Lens Close-Up
                    </h2>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full border border-neutral-200/40 shadow-sm">
                    <Activity className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
                    <span>{is120FPS ? "120FPS OPTIMAL ENGINE" : "60FPS STANDARD"}</span>
                  </div>
                </div>

                {/* 🔍 THE GIANT ULTRA-ZOOMED PRESENTATION STAGE FLOOR (FLOATING ON WHITE INTERFACE) */}
                <div className="relative z-10 flex-1 flex flex-col items-center justify-center my-6">
                  <div className="text-center mb-8">
                    <span className="text-[11px] uppercase tracking-widest font-mono text-zinc-400 block mb-1">
                      Interactive Cinematic Specimen
                    </span>
                    <h3 className="font-display font-semibold text-lg text-neutral-700">
                      Liquid Glass Bottom Nav Bar v26.4
                    </h3>
                  </div>

                  {/* Zoom stage container */}
                  <div className="relative p-12 rounded-[40px] bg-white border border-neutral-100 shadow-sm max-w-lg w-full flex justify-center py-16">
                    {/* Simulated desk matrix/lighting lines */}
                    <div className="absolute inset-x-8 top-1/2 h-[1px] bg-neutral-100 pointer-events-none" />
                    <div className="absolute inset-y-8 left-1/2 w-[1px] bg-neutral-100 pointer-events-none" />

                    {/* Highly responsive light gloss simulation indicator overlay */}
                    <div className="absolute top-4 right-4 flex items-center gap-1 opacity-75">
                      <Sun className="w-3 h-3 text-amber-500 animate-spin-slow" />
                      <span className="font-mono text-[8px] text-zinc-400">Speculosity Reactance: {lightAngle}°</span>
                    </div>

                    {/* Floating Zoomed Specimen */}
                    <div className="relative scale-110">
                      {/* Realistic shadow depth caster */}
                      <div 
                        className="absolute -inset-2.5 rounded-[30px] opacity-25 filter blur-xl transition-all duration-300 pointer-events-none"
                        style={{
                          background: `radial-gradient(circle, rgba(0,0,0,0.3) 0%, transparent 100%)`,
                          transform: `translateY(${8 + glassThickness}px) rotate(${lightAngle - 180}deg) scale(0.96)`
                        }}
                      />

                      {/* Translucency edge wrapper */}
                      <div 
                        className="relative flex items-center gap-3 px-4 py-3.5 rounded-[26px] border bg-white/20 overflow-hidden"
                        style={{
                          borderColor: `rgba(255, 255, 255, ${0.4 + glassThickness * 0.05})`,
                          backdropFilter: `blur(${16 + glassThickness * 4}px)`,
                          WebkitBackdropFilter: `blur(${16 + glassThickness * 4}px)`,
                          boxShadow: `
                            0 16px 45px -12px rgba(45, 55, 75, 0.12),
                            inset 0 1px 0 0 rgba(255, 255, 255, ${0.4 + glassThickness * 0.08}),
                            inset 0 -1.5px 3px 0 rgba(0, 0, 0, 0.06)
                          `
                        }}
                      >
                        {/* Interactive sheen highlights shifting on LightAngle */}
                        <div 
                          className="absolute inset-0 pointer-events-none mix-blend-color-dodge z-0 opacity-25"
                          style={{
                            background: `linear-gradient(${lightAngle}deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 45%, rgba(0,0,0,0.4) 100%)`
                          }}
                        />

                        {/* Staged active pill */}
                        <div className="absolute inset-y-3.5 left-4 right-4 pointer-events-none z-10 flex">
                          <motion.div
                            layoutId="stageActivePill"
                            transition={springConfig}
                            className="h-full rounded-[18px] relative"
                            style={{
                              width: `${100 / NAV_ITEMS.length}%`,
                              left: `${(activeIndex / NAV_ITEMS.length) * 100}%`,
                              backgroundColor: "rgba(255, 255, 255, 0.45)",
                              boxShadow: "0 2px 8px -1px rgba(0, 0, 0, 0.08), inset 0 1px 0 0 rgba(255, 255, 255, 0.6)"
                            }}
                          >
                            {/* Colorful refractive backglow */}
                            <motion.div
                              className="absolute -inset-2 rounded-[20px] opacity-45 blur-md pointer-events-none"
                              style={{
                                backgroundColor: NAV_ITEMS[activeIndex].glowColor
                              }}
                              animate={{
                                opacity: [0.35, 0.55, 0.35]
                              }}
                              transition={{ duration: 2, repeat: Infinity }}
                            />
                          </motion.div>
                        </div>

                        {/* Tab specimens */}
                        {NAV_ITEMS.map((item) => {
                          const IconComponent = item.icon;
                          const isSelected = item.id === activeTab;
                          
                          return (
                            <button
                              key={`stage-${item.id}`}
                              onClick={(e) => handleTabClick(item.id, item, e)}
                              className="relative z-20 flex flex-col items-center justify-center w-16 h-12 rounded-[18px] transition-all duration-300 pointer-events-auto cursor-pointer focus:outline-none"
                            >
                              {/* Particles ripples simulation */}
                              {isSelected && showRipples && ripples.map(ripple => (
                                <motion.span
                                  key={`stage-rip-${ripple.id}`}
                                  className="absolute rounded-full pointer-events-none z-0"
                                  style={{
                                    left: ripple.x,
                                    top: ripple.y,
                                    backgroundColor: item.color,
                                    width: 14,
                                    height: 14,
                                    x: "-50%",
                                    y: "-50%"
                                  }}
                                  initial={{ scale: 0.5, opacity: 0.8, filter: "blur(0px)" }}
                                  animate={{ scale: 7, opacity: 0, filter: "blur(7px)" }}
                                  transition={{ duration: 0.95 * speedMultiplier, ease: "easeOut" }}
                                />
                              ))}

                              {/* Icon component with micro-stretch */}
                              <motion.div
                                animate={isSelected ? {
                                  scale: [1, 0.8, 1.3, 0.92, 1.05, 1],
                                  y: [0, 3, -6, 1, -1, 0],
                                  skewX: isMovingRight ? [0, 5, -5, 0] : [0, -5, 5, 0]
                                } : {
                                  scale: 1,
                                  y: 0,
                                  skewX: 0
                                }}
                                transition={{
                                  duration: 0.7 * speedMultiplier,
                                  ease: "easeInOut"
                                }}
                                className={`relative z-10 transition-colors duration-300 ${
                                  isSelected ? "text-neutral-900" : "text-zinc-400 hover:text-zinc-600"
                                }`}
                              >
                                <IconComponent className="w-5 h-5 stroke-[2.3]" />
                                
                                {isSelected && (
                                  <motion.span 
                                    layoutId="stageActiveDot"
                                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
                                    style={{ backgroundColor: item.color }}
                                    transition={springConfig}
                                  />
                                )}
                              </motion.div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Informative Sub-Indicator */}
                  <div className="text-center mt-3 max-w-sm">
                    <p className="text-xs font-mono text-zinc-500 transition-all duration-300">
                      Active: <span className="text-zinc-800 font-extrabold uppercase">{activeTab}</span> — <span className="italic">{NAV_ITEMS[activeIndex].tagline}</span>
                    </p>
                  </div>
                </div>

                {/* Left Window Footer */}
                <div className="relative z-10 text-[10px] font-mono text-zinc-400 border-t border-neutral-200/50 pt-4 flex justify-between items-center">
                  <span>Apple Human Interface standards © 2026 Sandbox.</span>
                  <span>TAP SEC-PORT: PROMPT ACTIVE</span>
                </div>
              </div>

              {/* Studio Right Window: Professional Control Dashboard for Microinteractions */}
              <div className="w-full md:w-[380px] bg-neutral-900 text-white p-6 md:p-8 flex flex-col justify-between overflow-hidden">
                {/* Header title */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 text-zinc-400 mb-1">
                    <Sliders className="w-4 h-4 text-blue-400" />
                    <span className="font-mono text-[9px] uppercase tracking-widest">
                      Optics Configuration Core
                    </span>
                  </div>
                  <h3 className="font-display font-extrabold text-xl tracking-tight text-white">
                    Simulative Parameter Rig
                  </h3>
                  <p className="text-zinc-400 text-xs mt-1">
                    Deconstruct, observe, and adjust parameters of the microinteractions.
                  </p>
                </div>

                {/* Adjusting parameter sliders */}
                <div className="flex-1 space-y-5 overflow-y-auto no-scrollbar pr-1 max-h-[380px] md:max-h-none">
                  {/* Slow Motion Slider */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-neutral-300 font-medium flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-yellow-400" /> Animation Speed
                      </span>
                      <span className="font-mono text-[10px] text-zinc-400 font-bold bg-white/5 px-2 py-0.5 rounded">
                        {speedMultiplier === 1 ? "1.00x Direct Realtime" : `${speedMultiplier.toFixed(2)}x Macro Slow-Mo`}
                      </span>
                    </div>
                    <input 
                      type="range" 
                      min="0.05" 
                      max="1.0" 
                      step="0.05"
                      value={speedMultiplier}
                      onChange={(e) => {
                        setSpeedMultiplier(parseFloat(e.target.value));
                        addHapticLog(`Fluid timescale calibrated to ${e.target.value}x factor.`, "Time Morph [12ms]");
                      }}
                      className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                    <span className="text-[9px] text-zinc-500 block font-mono">
                      Drag left for slow-motion mechanics. Examine every liquid transition.
                    </span>
                  </div>

                  {/* Glass Thickness */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-neutral-300 font-medium flex items-center gap-1.5">
                        <Waves className="w-3.5 h-3.5 text-blue-400" /> Glass Thickness
                      </span>
                      <span className="font-mono text-[10px] text-zinc-400 font-bold bg-white/5 px-2 py-0.5 rounded">
                        {glassThickness}mm Caustic Depth
                      </span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="12" 
                      step="1"
                      value={glassThickness}
                      onChange={(e) => {
                        setGlassThickness(parseInt(e.target.value));
                        addHapticLog(`Caustic physical thickness recalibrated to ${e.target.value}mm.`, "Glass Mod [14ms]");
                      }}
                      className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                    <span className="text-[9px] text-zinc-500 block font-mono">
                      Controls refraction amount, backdrop blur levels, and inner gloss light spec.
                    </span>
                  </div>

                  {/* Specular Light Source Angle */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-neutral-300 font-medium flex items-center gap-1.5">
                        <Sun className="w-3.5 h-3.5 text-orange-400" /> Simulated Light Angle
                      </span>
                      <span className="font-mono text-[10px] text-zinc-400 font-bold bg-white/5 px-2 py-0.5 rounded">
                        {lightAngle}° Refraction Arc
                      </span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="360" 
                      step="5"
                      value={lightAngle}
                      onChange={(e) => {
                        setLightAngle(parseInt(e.target.value));
                      }}
                      className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                    <span className="text-[9px] text-zinc-500 block font-mono">
                      Simulates physical light source direction relative to the frosted glass surface.
                    </span>
                  </div>

                  {/* Stiffness (Elastic Coefficient) */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-neutral-300 font-medium flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-purple-400" /> Spring Stiffness
                      </span>
                      <span className="font-mono text-[10px] text-zinc-400 font-bold bg-white/5 px-2 py-0.5 rounded">
                        {stiffness} N/m
                      </span>
                    </div>
                    <input 
                      type="range" 
                      min="100" 
                      max="600" 
                      step="20"
                      value={stiffness}
                      onChange={(e) => {
                        setStiffness(parseInt(e.target.value));
                        addHapticLog(`Liquid capsule spring stiffness calibrated to ${e.target.value} units.`, "Spring Tension [10ms]");
                      }}
                      className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  {/* Damping */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-neutral-300 font-medium flex items-center gap-1.5">
                        <RefreshCw className="w-3.5 h-3.5 text-teal-400" /> Spring Damping
                      </span>
                      <span className="font-mono text-[10px] text-zinc-400 font-bold bg-white/5 px-2 py-0.5 rounded">
                        {damping} Damping
                      </span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="50" 
                      step="2"
                      value={damping}
                      onChange={(e) => {
                        setDamping(parseInt(e.target.value));
                        addHapticLog(`Viscous damping calibrated to ${e.target.value}.`, "Spring Friction [10ms]");
                      }}
                      className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  {/* Switch Controls */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      onClick={() => {
                        setShowRipples(!showRipples);
                        addHapticLog(`Liquid glass ripple effects ${!showRipples ? "enabled" : "disabled"}.`, "Optic Toggle [6ms]");
                      }}
                      className={`px-3 py-2 rounded-xl text-[11px] font-mono font-semibold tracking-wider uppercase border text-center cursor-pointer transition-all ${
                        showRipples 
                          ? "bg-blue-500/15 border-blue-500/30 text-blue-400" 
                          : "bg-transparent border-neutral-800 text-neutral-500"
                      }`}
                    >
                      <span>Ripples: {showRipples ? "ON" : "OFF"}</span>
                    </button>

                    <button
                      onClick={() => {
                        setIs120FPS(!is120FPS);
                        addHapticLog(`Simulation frequency preset configured to ${!is120FPS ? "120Hz" : "60Hz"}.`, "Hz Target [6ms]");
                        playHapticSound(!is120FPS ? 490 : 380, 0.1, "click");
                      }}
                      className={`px-3 py-2 rounded-xl text-[11px] font-mono font-semibold tracking-wider uppercase border text-center cursor-pointer transition-all ${
                        is120FPS 
                          ? "bg-green-500/15 border-green-500/30 text-green-400" 
                          : "bg-transparent border-neutral-800 text-neutral-500"
                      }`}
                    >
                      <span>{is120FPS ? "120 FPS MODE" : "60 FPS MODE"}</span>
                    </button>
                  </div>
                </div>

                {/* 📋 REAL-TIME FEEDBACK LOGS WINDOW (Simulated Taptic & Specular telemetry) */}
                <div className="mt-6 border-t border-neutral-800 pt-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 font-extrabold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-blue-400" /> Specular Haptic Feeds
                    </span>
                    <button
                      onClick={() => setHapticLogs([])}
                      className="text-[9px] font-mono text-zinc-500 hover:text-white transition-all underline focus:outline-none cursor-pointer"
                    >
                      Flush Logs
                    </button>
                  </div>

                  <div className="h-32 bg-neutral-950/60 border border-neutral-800/40 rounded-xl p-3 font-mono text-[9px] text-zinc-400 overflow-y-auto space-y-2 no-scrollbar">
                    {hapticLogs.length === 0 ? (
                      <div className="h-full flex items-center justify-center text-zinc-600 italic">
                        Tap navigation specimens to witness real-time haptic & specular metrics.
                      </div>
                    ) : (
                      hapticLogs.map((log) => (
                        <div key={log.id} className="leading-normal flex justify-between gap-1 border-b border-white/[0.02] pb-1 animate-fade-in">
                          <span className="text-zinc-600 block shrink-0">{log.time}</span>
                          <span className="text-zinc-300 flex-1">{log.text}</span>
                          <span className="text-green-500 shrink-0 select-none font-extrabold text-[8px] bg-green-500/10 px-1 py-0.2 rounded font-sans uppercase">
                            {log.strength}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Close Button Inside Panel */}
                <button
                  onClick={() => setIsLabOpen(false)}
                  className="mt-6 w-full py-3 bg-white text-black hover:bg-neutral-100 rounded-xl font-display font-semibold text-xs tracking-wide uppercase transition-all duration-300 shadow-lg cursor-pointer"
                >
                  Return to Main App Stage
                </button>
              </div>

              {/* Absolute Close Widget Button */}
              <button
                onClick={() => setIsLabOpen(false)}
                className="absolute top-4 right-4 md:right-[400px] z-35 p-2 rounded-full bg-white/80 hover:bg-neutral-200 border border-neutral-200/50 text-neutral-800 hover:text-neutral-900 transition-all cursor-pointer shadow-sm"
                title="Exit Showcase View"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
