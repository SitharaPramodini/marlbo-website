import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import cartVideo from "../../assets/hero/shopping-cart.mp4"; // ✅ adjust path if needed

function Container({ children }) {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-0">{children}</div>
  );
}

const SLIDES = [
  "/hero/hero_1.jpg",
  "/hero/hero_2.jpg",
  "/hero/hero_3.jpg",
  "/hero/hero_4.jpg",
  "/hero/hero_5.jpg",
  "/hero/hero_6.jpg",
];

/**
 * ✅ Letter-by-letter reveal (loops forever)
 * ✅ "MARLBO TRADING COMPANY" with bloom glow + gradient letters
 * ✅ Handles spaces properly
 */
function MarlboTypeBloom() {
  const phrase = "MARLBO TRADING COMPANY";
  const chars = phrase.split("");

  const speedMs = 75;
  const startDelayMs = 260;
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    let startTimeout;
    let intervalId;

    startTimeout = setTimeout(() => {
      intervalId = setInterval(() => {
        setVisibleCount((c) => {
          if (c >= chars.length) {
            clearInterval(intervalId);
            return c;
          }
          return c + 1;
        });
      }, speedMs);
    }, startDelayMs);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(intervalId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative select-none">
      {/* bloom blobs */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-40 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-3xl animate-[bloom_2.8s_ease-in-out_infinite]" />

      {/* animated letters */}
      <div className="mt-2 flex flex-wrap items-baseline gap-x-1 gap-y-2">
        {chars.map((ch, i) => {
          const visible = i < visibleCount;

          if (ch === " ") {
            return (
              <span
                key={`space-${i}`}
                className={[
                  "inline-block w-3 md:w-4",
                  "transition-all duration-300",
                  visible ? "opacity-100" : "opacity-0",
                ].join(" ")}
              >
                &nbsp;
              </span>
            );
          }

          return (
            <span
              key={`${ch}-${i}`}
              className={[
                "text-4xl md:text-5xl font-black leading-none",
                "bg-gradient-to-r from-sky-200 via-white to-blue-200 bg-clip-text text-transparent",
                "drop-shadow-[0_0_18px_rgba(56,189,248,0.18)]",
                "transition-all duration-300",
                visible
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-3 scale-[0.96]",
              ].join(" ")}
            >
              {ch}
            </span>
          );
        })}
      </div>

      {/* underline */}
      <div className="mt-3 h-[1px] w-56 bg-gradient-to-r from-transparent via-sky-400/35 to-transparent" />

      <style>{`
        @keyframes bloom {
          0%, 100% { transform: translate(-50%, -50%) scale(0.95); opacity: .35; }
          50%      { transform: translate(-50%, -50%) scale(1.12); opacity: .75; }
        }
      `}</style>
    </div>
  );
}

/**
 * ✅ SAME as your HTML/CSS example:
 * - vertical loop animation
 * - colored blocks
 * - prevents half-cut using w-fit + whitespace-nowrap
 */
function RotatingKeywords() {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <p className="text-[19px] sm:text-[26px] font-bold tracking-wide text-white/80 uppercase">
        We Provide
      </p>

      <section
        className="
          hero-anim
          h-[75px] overflow-hidden
          inline-block w-fit max-w-full
        "
      >
      
        <div className="hero-anim-track">
          <div className="hero-anim-item h-[44px] mb-[44px] first">
            <div className="hero-pill sm:text-[25px] text-[16px]">Test &amp; Measurement</div>
          </div>
          <div className="hero-anim-item h-[44px] mb-[44px] second">
            <div className="hero-pill sm:text-[25px] text-[16px]">Energy</div>
          </div>
          <div className="hero-anim-item h-[44px] mb-[44px] third">
            <div className="hero-pill sm:text-[25px] text-[16px]">Safety Solutions</div>
          </div>
          <div className="hero-anim-item h-[44px] mb-[44px] first">
            <div className="hero-pill sm:text-[25px] text-[16px]">Test &amp; Measurement</div>
          </div>
        </div>
      </section>

      <style>{`
        /* === Same structure behavior as your HTML/CSS === */
        .hero-anim-track {
          animation: hero-text-animation 8s infinite;
        }

        /* each row container */
        .hero-anim-item {
          display: block;
        }

        /* the pill itself */
        .hero-pill {
        
          display: inline-block;
          padding: 1px 18px;
          height: 44px;
          line-height: 32px; /* keeps text vertically centered */
          border-radius: 8px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;

          /* ✅ IMPORTANT: prevents half-cut */
          white-space: nowrap;
          width: fit-content;
          max-width: 100%;

          /* fits your hero style */
          color: white;
          box-shadow: 0 10px 25px rgba(0,0,0,0.25);
        }

        /* colors same idea as your sample */
        .first .hero-pill  { background: #20a7d8; }
        .second .hero-pill { background: #CD921E; }
        .third .hero-pill  { background: #c10528; }

        @keyframes hero-text-animation {
          0%   { transform: translateY(0); }
          10%  { transform: translateY(0); }
          20%  { transform: translateY(-88px); }
          33%  { transform: translateY(-88px); }
          43%  { transform: translateY(-176px); }
          60%  { transform: translateY(-176px); }
          70%  { transform: translateY(-264px); }
          100% { transform: translateY(-264px); }
        }
      `}</style>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* ✅ Background Image Slider */}
      <div className="absolute inset-0">
        {SLIDES.map((src, i) => (
          <motion.div
            key={src}
            className="absolute inset-0"
            initial={{ opacity: i === 0 ? 1 : 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 5,
              times: [0, 0.12, 0.82, 1],
              repeat: Infinity,
              repeatDelay: (SLIDES.length - 1) * 5,
              delay: i * 5,
              ease: "easeInOut",
            }}
          >
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: `url(${src})` }}
            />
          </motion.div>
        ))}
      </div>

      {/* ✅ Fallback */}
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(/hero-fallback.jpg)` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-[#020a1a]/40 to-slate-950/65" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1WSwwLjAyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-15" />

      {/* Glow blobs */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-sky-500/12 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-180px] left-[-150px] h-80 w-80 rounded-full bg-cyan-500/08 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-150px] right-[-150px] h-80 w-80 rounded-full bg-indigo-500/08 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 right-1/4 h-60 w-60 rounded-full bg-sky-400/07 blur-3xl" />

      <Container>
        <div className="relative z-10 flex h-screen items-center">
          <div className="max-w-3xl pt-6">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="inline-flex"
            >
              {/* <div className="group relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 pl-1.5 pr-4 py-1 backdrop-blur-md hover:border-sky-400/40 transition-all duration-300">
                <div className="relative flex items-center justify-center">
                  <span className="absolute h-2.5 w-2.5 rounded-full bg-sky-400 animate-ping opacity-75" />
                  <span className="relative h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]" />
                </div>
                <span className="text-xs font-semibold text-sky-200/95 tracking-wide">
                  Brand Presence • Solutions Hub • Technical Authority
                </span>
              </div> */}
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 text-3xl md:text-5xl font-bold leading-[1.1]"
            >
              <span className="relative inline-block w-220">
                <MarlboTypeBloom />
              </span>

              {/* ✅ NEW: exact HTML/CSS-style rotating keywords */}
              <RotatingKeywords />
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 text-sm md:text-base leading-relaxed text-slate-300 max-w-2xl"
            >
              Explore comprehensive solutions, diverse industries, and technical
              resources for professional measurement and safety equipment. For
              purchases and secure checkout, visit{" "}
              <span className="relative inline-block group/link">
                <span className="font-semibold text-white group-hover/link:text-sky-300 transition-colors duration-200">
                  buymarlbo.com
                </span>
                <span className="absolute -bottom-0.5 left-0 h-[2px] w-0 bg-sky-400 group-hover/link:w-full transition-all duration-300" />
              </span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 flex flex-wrap gap-3"
            >
              <a
                href="#products-solutions"
                className="group relative inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-sky-500 shadow-xl shadow-sky-600/30"
              >
                <span className="relative z-10 inline-flex items-center gap-2">
                  Explore Solutions
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <span className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:shadow-[0_0_30px_rgba(56,189,248,0.65)]" />
                <span className="pointer-events-none absolute -inset-1 rounded-xl bg-sky-400/20 blur opacity-0 transition-all duration-300 group-hover:opacity-100" />
              </a>

              <a
                href="https://buymarlbo.com"
                target="_blank"
                rel="noreferrer"
                className="group relative inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/30"
              >
                <span className="relative z-10">Go to BuyMarlbo.com</span>
                <span className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:shadow-[0_0_25px_rgba(56,189,248,0.25)]" />
              </a>
            </motion.div>
          </div>
        </div>
      </Container>

      {/* ✅ Bigger + blue background animated cart (clickable) */}
      <a
        href="https://buymarlbo.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="Go to BuyMarlbo.com"
        className="fixed bottom-6 right-6 z-[60] group"
      >
        <span className="absolute -inset-6 rounded-full bg-sky-500/35 blur-2xl opacity-80 group-hover:opacity-100 transition" />

        <div className="relative h-[72px] w-[72px] rounded-full overflow-hidden">
          <div className="absolute inset-0 rounded-full bg-sky-600 shadow-2xl shadow-sky-500/50 ring-2 ring-white/20" />
          <div className="absolute inset-2 rounded-full bg-sky-400/20 blur-xl" />

          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            controls={false}
            className="relative z-10 h-full w-full object-cover pointer-events-none"
          >
            <source src={cartVideo} type="video/mp4" />
          </video>
        </div>
      </a>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-slate-950 to-transparent" />
    </section>
  );
}
