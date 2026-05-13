import { motion, useScroll, useTransform, useSpring, useMotionValue, useAnimationFrame, useInView } from "motion/react";
import { useRef, useEffect, useState } from "react";

// Professional Animation Variants
const fadeInUp = {
  initial: { opacity: 0, y: 40, filter: "blur(10px)", scale: 0.98 },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)", scale: 1 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.95, filter: "blur(10px)" },
  whileInView: { opacity: 1, scale: 1, filter: "blur(0px)" },
  viewport: { once: true },
  transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] }
};

const letterReveal = {
  initial: { opacity: 0, letterSpacing: "-0.05em", filter: "blur(10px)" },
  whileInView: { opacity: 1, letterSpacing: "normal", filter: "blur(0px)" },
  transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] }
};

function SoulParticles() {
  const [particles, setParticles] = useState([]);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const p = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      baseOpacity: Math.random() * 0.3 + 0.1,
      speed: Math.random() * 20 + 10,
    }));
    setParticles(p);

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <Particle key={p.id} p={p} mouseX={mouseX} mouseY={mouseY} />
      ))}
    </div>
  );
}

function Particle({ p, mouseX, mouseY }) {
  const x = useSpring(useMotionValue(p.x + "%"), { stiffness: 50, damping: 20 });
  const y = useSpring(useMotionValue(p.y + "%"), { stiffness: 50, damping: 20 });

  useEffect(() => {
    const update = () => {
      const mx = mouseX.get();
      const my = mouseY.get();
      const px = (p.x / 100) * window.innerWidth;
      const py = (p.y / 100) * window.innerHeight;
      const dx = mx - px;
      const dy = my - py;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 200) {
        const force = (200 - dist) / 200;
        x.set(p.x - (dx / window.innerWidth) * 50 * force + "%");
        y.set(p.y - (dy / window.innerHeight) * 50 * force + "%");
      } else {
        x.set(p.x + "%");
        y.set(p.y + "%");
      }
      requestAnimationFrame(update);
    };
    const animId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <motion.div
      style={{ left: x, top: y, width: p.size, height: p.size, opacity: p.baseOpacity }}
      className="absolute bg-white rounded-full blur-[1px]"
    />
  );
}

function App() {
  const homeRef = useRef(null);
  const soulRef = useRef(null);
  const orbitContainerRef = useRef(null);
  const footerRef = useRef(null);

  const isHomeInView = useInView(homeRef, { amount: 0.3 });
  const isSoulInView = useInView(soulRef, { amount: 0.3 });
  const isArchiveInView = useInView(orbitContainerRef, { amount: 0.3 });
  const isFooterInView = useInView(footerRef, { amount: 0.3 });

  const [activeSection, setActiveSection] = useState("home");
  const [hoveredSection, setHoveredSection] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isHomeInView) setActiveSection("home");
  }, [isHomeInView]);

  useEffect(() => {
    if (isSoulInView) setActiveSection("soul");
  }, [isSoulInView]);

  useEffect(() => {
    if (isArchiveInView) setActiveSection("archive");
  }, [isArchiveInView]);
  const autoRotation = useMotionValue(0);

  // Mouse Tracking for Soul Spotlight
  useEffect(() => {
    const handleMouseMove = (e) => {
      document.body.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.body.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const { scrollYProgress: orbitScroll } = useScroll({
    target: orbitContainerRef,
    offset: ["start end", "end start"],
  });

  const smoothOrbit = useSpring(orbitScroll, { stiffness: 100, damping: 30 });
  const radiusScale = useTransform(smoothOrbit, [0.3, 0.5, 0.7], [0.85, 1, 0.85]);
  const spread = useTransform(smoothOrbit, [0.3, 0.7], [1, 1.1]);

  useAnimationFrame((time, delta) => {
    if (!isPaused) {
      const currentRotation = autoRotation.get();
      autoRotation.set(currentRotation + (delta / 1000) * 15);
    }
  });

  const navItems = [
    { label: "HOME", href: "#home" },
    { label: "SOUL", href: "#soul" },
    { label: "ARCHIVE", href: "#archive" },
  ];

  const collection = [
    { img: "/BX1 (1).png", id: "BX-001", title: "REAPER", desc: "RAW DENIM" },
    { img: "/BX1 (2).png", id: "BX-002", title: "HOLLOW", desc: "TECH-WEAR" },
    { img: "/BX1 (3).png", id: "BX-003", title: "BANKAI", desc: "SILHOUETTE" },
    { img: "/BX1 (4).png", id: "BX-004", title: "SPIRIT", desc: "MINIMALIST" },
    { img: "/BX1 (5).png", id: "BX-005", title: "GHOST", desc: "DISTRESSED" },
  ];

  const socialLinks = [
    {
      name: "Instagram",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      )
    },
    {
      name: "X",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
    },
    {
      name: "TikTok",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
        </svg>
      )
    },
    {
      name: "Discord",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037 19.736 19.736 0 0 0-4.885 1.515.069.069 0 0 0-.032.027C.533 9.048-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      )
    }
  ];

  const horizontalPadding = "px-6 md:px-16";

  return (
    <div className="relative h-screen w-full overflow-x-hidden overflow-y-auto bg-black text-white selection:bg-white selection:text-black font-inter max-w-[100vw] overscroll-none snap-y snap-proximity scroll-smooth">
      <div className="bg-noise" />
      <div className="soul-spotlight" />

      {/* HERO SECTION */}
      <section id="home" ref={homeRef} className="relative h-screen w-full overflow-hidden bg-black snap-start">
        <SoulParticles />
        <motion.div
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-0 overflow-hidden"
          style={{ transform: 'translate3d(0,0,0)' }}
        >
          <video
            muted
            autoPlay
            loop
            playsInline
            preload="auto"
            poster="/hero-poster.jpg"
            className="h-full w-full object-cover opacity-60"
            style={{ willChange: 'transform', filter: 'brightness(0.9)' }}
          >
            <source src="/ichigo.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
        </motion.div>

        <div className={`relative z-30 pt-6 md:pt-8 ${horizontalPadding}`}>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-bodoni text-2xl md:text-5xl font-black tracking-tight text-white uppercase italic"
          >
            FashiNEach
          </motion.h1>
        </div>

        <div className={`relative z-10 h-full flex flex-col justify-center items-start ${horizontalPadding} max-w-5xl mt-[-40px]`}>
          <motion.div
            initial="initial"
            animate="animate"
            variants={{
              initial: { opacity: 0 },
              animate: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.4 } }
            }}
            className="space-y-6"
          >
            <motion.p
              variants={{
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-space text-[10px] md:text-xs font-bold tracking-[0.6em] text-white/30 uppercase italic"
            >
              Spirit Dust Repository_
            </motion.p>
            <motion.h2
              variants={{
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-tenor text-4xl md:text-6xl font-normal tracking-tight text-white leading-[1.1] uppercase"
            >
              Where Fashion <br /> meets Soul
            </motion.h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-10 md:mt-12"
          >
            <a href="#archive" className="font-space px-10 py-4 md:py-5 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-transparent hover:text-white border-2 border-white transition-all duration-300 text-center">Explore Collection</a>
            <a href="#soul" className="font-space px-10 py-4 md:py-5 bg-transparent text-white text-[10px] font-bold uppercase tracking-[0.2em] border-2 border-white/30 hover:border-white transition-all text-center">About Brand</a>
          </motion.div>
        </div>

        <motion.nav
          initial={{ opacity: 0, y: 50 }}
          animate={{ 
            opacity: isFooterInView ? 0 : 1, 
            y: isFooterInView ? 100 : 0 
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 md:absolute md:right-16 md:left-auto md:translate-x-0 z-50 w-[85%] md:w-auto font-space"
        >
          <div className="flex bg-neutral-950/60 backdrop-blur-2xl border border-white/10 rounded-full p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
            {navItems.map((item) => (
              <NavItem 
                key={item.label} 
                item={item} 
                isActive={activeSection === item.href.slice(1)} 
                isHoveredByParent={hoveredSection === item.label}
                setHoveredSection={setHoveredSection}
                hasAnyHover={hoveredSection !== null}
              />
            ))}
          </div>
        </motion.nav>
      </section>

      {/* SOUL SECTION */}
      <section id="soul" ref={soulRef} className="relative h-screen bg-black text-white overflow-hidden border-t border-white/5 px-6 md:px-16 flex flex-col items-center justify-start md:justify-center max-w-full snap-start pt-16 md:pt-0">
        <div className="relative z-10 w-full flex flex-col md:grid md:grid-cols-[0.8fr_1.2fr] gap-12 md:gap-10 items-center">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="flex flex-col items-start text-left space-y-6"
          >
            <motion.h2 variants={fadeInUp} className="font-tenor text-3xl md:text-6xl font-normal tracking-tight leading-[1] uppercase">Release <br /> The Soul. <br /> Bleach <br /> The System.</motion.h2>
            <motion.div variants={fadeInUp} className="border-l border-white/20 pl-6 py-1">
              <p className="font-inter text-[10px] md:text-sm font-medium tracking-tight leading-[1.8] max-w-sm text-white/70">
                <span className="font-bodoni font-black text-white uppercase italic text-xs md:text-base">FashiNEach</span> is a <span className="font-bodoni italic text-white text-xs md:text-base">minimalist</span> fashion brand that fuses modern technology with the iconic style of the anime <span className="font-bodoni italic text-white text-xs md:text-base">Bleach</span>. We strip away digital noise to find the pure <span className="font-bodoni italic text-white text-xs md:text-base">soul</span> of style.
              </p>
            </motion.div>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="relative w-full flex justify-end"
          >
            <div className="w-full md:w-[110%] grid grid-cols-2 gap-2 md:gap-4 aspect-video bg-white/5 p-2 md:p-4 border border-white/10 shadow-2xl backdrop-blur-md rounded-sm">
              {[1, 2, 3, 4].map((num) => (
                <motion.div
                  key={num}
                  variants={scaleIn}
                  className="relative group overflow-hidden border border-white/5 bg-neutral-900 aspect-video"
                >
                  <div className="absolute top-2 left-2 md:top-3 md:left-3 z-10 flex items-center gap-1 md:gap-2">
                    <div className="w-1 md:w-1.5 md:h-1.5 bg-red-600 rounded-full animate-pulse" />
                    <span className="text-[7px] md:text-[10px] font-mono opacity-60 uppercase tracking-widest">FEED_0{num}</span>
                  </div>
                  <img src={`/assets/bleach gif (${num}).gif`} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-1000" alt="" />
                  <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.15)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_2px,3px_100%] opacity-20" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="archive" ref={orbitContainerRef} className="relative h-screen bg-black text-white overflow-hidden border-t border-white/5 px-6 md:px-16 flex items-center justify-center max-w-full snap-start pb-24 md:pb-0">
        <div className="relative z-10 w-full flex flex-col md:grid md:grid-cols-12 items-center gap-4 md:gap-4">

          <div className="w-full md:col-span-7 relative flex items-center justify-center md:justify-start md:pl-20">
            <motion.div
              style={{ scale: radiusScale, rotate: autoRotation }}
              className="relative w-[300px] md:w-[650px] h-[300px] md:h-[650px] flex items-center justify-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1.5 }}
            >
              {collection.map((item, i) => (
                <OrbitItem
                  key={item.id}
                  item={item}
                  index={i}
                  total={collection.length}
                  spread={spread}
                  globalRotation={autoRotation}
                  setIsPaused={setIsPaused}
                />
              ))}
            </motion.div>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="w-full md:col-span-5 flex flex-col items-center md:items-end text-center md:text-right space-y-6 md:space-y-6 mt-[-20px] md:mt-0"
          >
            <div className="space-y-2">
              <motion.p variants={fadeInUp} className="font-space text-[8px] md:text-[10px] font-bold tracking-[0.5em] text-white/30 uppercase italic">Collection_2026</motion.p>
              <motion.h2 variants={fadeInUp} className="font-tenor text-3xl md:text-6xl font-normal tracking-tight uppercase leading-none text-white">Our Archive</motion.h2>
            </div>
            <motion.p variants={fadeInUp} className="font-inter text-[10px] md:text-sm font-medium tracking-tight text-white/50 max-w-[260px] md:max-w-[300px] leading-relaxed">
              A curated selection of spirit-infused artifacts. Exploring the boundary between digital precision and raw aesthetic.
            </motion.p>
            <motion.button
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full md:w-auto font-space px-12 py-5 bg-white text-black text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-neutral-200 transition-all border border-white"
            >
              View All Collection
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* REFINED FOOTER */}
      <footer ref={footerRef} className="bg-black text-white pt-16 md:pt-24 pb-8 md:pb-12 border-t border-white/5 overflow-hidden snap-start">
        <div className={`${horizontalPadding} w-full`}>
          <div className="grid md:grid-cols-[1fr_auto] gap-8 md:gap-12 items-end">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div className="space-y-4 text-center md:text-left">
                <motion.p variants={fadeInUp} className="font-space text-[10px] font-bold tracking-[0.8em] text-white/20 uppercase">Stay Synchronized</motion.p>
                <motion.h2 variants={fadeInUp} className="font-tenor text-4xl md:text-7xl font-normal tracking-tight uppercase leading-tight text-white">Soul Society <br /> is calling</motion.h2>
              </div>

              <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center md:justify-start gap-6 md:gap-10">
                <span className="font-space text-[9px] font-bold tracking-[0.2em] uppercase text-white/30 italic whitespace-nowrap">Join the society_</span>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="flex items-center"
                >
                  <svg width="30" height="15" viewBox="0 0 40 20" fill="none" className="text-white/30">
                    <path d="M0 10H38M38 10L30 2M38 10L30 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.div>

                <div className="flex items-center gap-8 md:gap-10">
                  {socialLinks.map((link) => (
                    <a key={link.name} href="#" className="text-white/30 hover:text-white transition-all duration-300 transform hover:-translate-y-1" title={link.name}>
                      {link.icon}
                    </a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center md:items-end space-y-6 md:space-y-10"
            >
              <div className="px-6 py-3 border border-white/10 rounded-full flex items-center gap-4 bg-white/[0.02]">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                <span className="font-space text-[9px] font-bold tracking-[0.2em] uppercase opacity-60 text-white">Status: Released_Soul_v1.0</span>
              </div>
              <div className="text-center md:text-right font-space space-y-3">
                <p className="text-[8px] font-bold tracking-[0.4em] text-white/10 uppercase">FashiNEach Official Repository</p>
                <div className="flex flex-col md:flex-row items-center md:items-end gap-2 md:gap-10 text-[8px] tracking-[0.3em] text-white/20 uppercase font-bold">
                  <span>©2026 FashiNEach_SYSTEM</span>
                  <span>ALL RIGHTS RESERVED_</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function OrbitItem({ item, index, total, spread, globalRotation, setIsPaused }) {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const radius = isMobile ? 85 : 230;

  const path = `M ${radius + 100}, ${radius + 100} m -${radius}, 0 a ${radius},${radius} 0 1,0 ${radius * 2},0 a ${radius},${radius} 0 1,0 -${radius * 2},0`;
  const basePosition = (index / total) * 100;
  const distance = useTransform(spread, (s) => `${basePosition * s}%`);

  return (
    <motion.div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: isMobile ? "90px" : "160px",
        height: isMobile ? "130px" : "220px",
        offsetPath: `path('${path}')`,
        offsetDistance: distance,
      }}
      className="group pointer-events-auto"
      onMouseEnter={() => !isMobile && setIsPaused(true)}
      onMouseLeave={() => !isMobile && setIsPaused(false)}
    >
      <motion.div
        whileHover={{ scale: 1.1, zIndex: 50 }}
        className="relative h-full w-full bg-white border border-white/10 p-2 md:p-3 transition-all duration-500 hover:shadow-[0_0_50px_rgba(255,255,255,0.2)]"
      >
        <div className="relative w-full h-[70%] overflow-hidden bg-neutral-50">
          <img src={item.img} alt={item.title} className="w-full h-full object-contain transition-all duration-700 p-1 md:p-2" />
        </div>
        <div className="mt-2 md:mt-3 text-black text-left">
          <p className="text-[6px] md:text-[7px] font-bold tracking-widest opacity-30">{item.id}</p>
          <h3 className="text-[8px] md:text-[10px] font-bold tracking-tighter uppercase mb-0.5">{item.title}</h3>
          <div className="h-[1px] w-3 md:w-4 bg-black/10 group-hover:w-full transition-all duration-500" />
        </div>
      </motion.div>
    </motion.div>
  );
}

function NavItem({ item, isActive, isHoveredByParent, setHoveredSection, hasAnyHover }) {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  // On mobile, show pill if hovered OR if active section (and nothing is hovered).
  // On desktop, ONLY show pill if hovered.
  const shouldShowPill = isHoveredByParent || (!hasAnyHover && isActive && isMobile);

  return (
    <a
      href={item.href}
      className={`relative px-5 md:px-6 py-2.5 md:py-3 text-[9px] md:text-[10px] font-bold tracking-[0.2em] transition-colors duration-300 z-10 text-center flex-1 whitespace-nowrap uppercase ${shouldShowPill ? 'text-black' : 'text-white/50'}`}
      onMouseEnter={() => setHoveredSection(item.label)}
      onMouseLeave={() => setHoveredSection(null)}
    >
      {shouldShowPill && (
        <motion.div
          layoutId="nav-pill"
          className="absolute inset-0 bg-white rounded-full -z-10"
          initial={false}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}
      {item.label}
    </a>
  );
}

export default App;
