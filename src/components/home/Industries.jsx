import { motion } from "framer-motion";
import Container from "../common/Container.jsx";
import { Zap, Factory, HardHat, Radio, Flame, Wrench } from "lucide-react";

const INDUSTRIES = [
  { title: "Power & Utilities",      Icon: Zap,     desc: "Grid infrastructure & energy systems" },
  { title: "Manufacturing",          Icon: Factory,  desc: "Industrial process & safety compliance" },
  { title: "Construction",           Icon: HardHat,  desc: "Site safety & project management" },
  { title: "Telecommunications",     Icon: Radio,    desc: "Network operations & field service" },
  { title: "Oil & Gas",              Icon: Flame,    desc: "Hazardous environment protection" },
  { title: "Facilities Maintenance", Icon: Wrench,   desc: "Building systems & preventive care" },
];

function IndustryCard({ title, Icon, desc }) {
  return (
    <div
      className="
        group relative shrink-0
        w-[320px] h-[106px]
        flex items-center gap-5
        rounded-2xl border border-white/10 bg-white/[0.04]
        px-6
        cursor-default select-none
        transition-all duration-200 ease-out
        hover:border-sky-500/50 hover:bg-sky-950/30
        hover:-translate-y-[3px]
        hover:shadow-[0_8px_32px_rgba(2,132,199,0.18)]
      "
    >
      {/* Icon */}
      <div
        className="
          flex h-13 w-13 shrink-0 items-center justify-center
          rounded-xl bg-white/5 ring-1 ring-white/10
          transition-all duration-200
          group-hover:bg-sky-500/15 group-hover:ring-sky-400/30
        "
        style={{ width: "52px", height: "52px" }}
      >
        <Icon
          className="text-slate-400 transition-colors duration-200 group-hover:text-sky-400"
          size={22}
          strokeWidth={1.8}
        />
      </div>

      {/* Text */}
      <div className="min-w-0 flex-1">
        <h4 className="text-base font-semibold text-white leading-tight truncate">{title}</h4>
        <p className="mt-1.5 text-sm text-slate-500 leading-tight line-clamp-1 group-hover:text-slate-400 transition-colors duration-200">
          {desc}
        </p>
      </div>
    </div>
  );
}

export default function Industries() {
  const loopItems = [...INDUSTRIES, ...INDUSTRIES];

  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-slate-950 border-t border-white/10 py-14 md:py-16"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-[#020a1a]/35 to-slate-950/70" />
      </div>

      <Container>
        <div className="relative z-10 grid gap-8 md:grid-cols-12 md:items-center">

          {/* Left label block */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-sky-400 text-sm font-semibold tracking-wide uppercase">
              Industries we serve
            </p>
            <h3 className="text-2xl md:text-3xl font-bold text-white leading-snug">
              Built for real<br className="hidden md:block" /> field conditions
            </h3>
            <p className="text-sm md:text-base text-slate-400 max-w-xs">
              Coverage across key sectors — power, telecom, manufacturing, and safety.
            </p>
          </div>

          {/* Scrolling cards */}
          <div className="md:col-span-8 relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-slate-950 to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-slate-950 to-transparent z-10" />

            <motion.div
              className="flex gap-4 py-4"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            >
              {loopItems.map((item, i) => (
                <IndustryCard key={`${item.title}-${i}`} {...item} />
              ))}
            </motion.div>
          </div>

        </div>
      </Container>
    </section>
  );
}