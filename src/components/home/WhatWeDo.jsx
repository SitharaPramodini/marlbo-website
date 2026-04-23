// WhatWeDo.jsx
import { motion } from "framer-motion";
import { Activity, Zap, ShieldCheck, Headset } from "lucide-react";
import Container from "../common/Container.jsx";

const ITEMS = [
  {
    title: "Test & Measurement",
    desc: "Professional tools for electrical testing and diagnostics.",
    Icon: Activity,
    grad: "from-sky-200/80 via-indigo-200/55 to-fuchsia-200/70",
    blob: "bg-sky-500/35",
  },
  {
    title: "Energy Equipment",
    desc: "Solutions supporting reliability, maintenance and performance.",
    Icon: Zap,
    grad: "from-cyan-200/80 via-sky-200/55 to-indigo-200/70",
    blob: "bg-cyan-500/35",
  },
  {
    title: "Safety Solutions",
    desc: "PPE and safety equipment for industrial environments.",
    Icon: ShieldCheck,
    grad: "from-indigo-200/80 via-sky-200/55 to-cyan-200/70",
    blob: "bg-indigo-500/35",
  },
  {
    title: "Services & Support",
    desc: "Guidance, selection support, and technical assistance.",
    Icon: Headset,
    grad: "from-fuchsia-200/75 via-indigo-200/55 to-sky-200/75",
    blob: "bg-fuchsia-500/30",
  },
];

function WhatWeDoCard({ title, desc, Icon, grad, blob }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.25 }}
      className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-7 backdrop-blur-sm"
    >
      {/* ✅ Colorful gradient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className={`absolute inset-0 bg-gradient-to-br ${grad}`} />
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/5" />
        <div className="absolute inset-0 opacity-[0.10] [background-image:radial-gradient(rgba(2,6,23,0.28)_1px,transparent_1px)] [background-size:14px_14px]" />
        <div className={`absolute -top-16 -left-16 h-56 w-56 rounded-full blur-3xl ${blob}`} />
        <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full blur-3xl bg-sky-500/20" />
      </div>

      {/* ✅ Hover glow border (blue) */}
      <div className="pointer-events-none absolute -inset-[1px] rounded-[28px] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-0 rounded-[28px] ring-2 ring-sky-400/60" />
        <div className="absolute -inset-6 rounded-[28px] bg-sky-500/25 blur-2xl" />
      </div>

      {/* content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* ✅ bigger icon + rotate slightly on hover */}
        <div
          className="
            grid h-16 w-16 place-items-center rounded-2xl bg-sky-600
            shadow-[0_12px_30px_rgba(2,132,199,0.38)]
            ring-1 ring-white/25
            transition-transform duration-300 ease-out
            group-hover:scale-110 group-hover:rotate-[10deg]
          "
        >
          <Icon className="h-8 w-8 text-white" />
        </div>

        <h4 className="mt-4 text-xl font-extrabold text-slate-950">{title}</h4>

        <p className="mt-3 text-[15px] leading-relaxed text-slate-900/70 max-w-md">
          {desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function WhatWeDo() {
  return (
    <section id="services" className="border-t border-white/10 bg-[#020a1a] py-14 md:py-16">
      <Container>
        <p className="text-sky-300 font-semibold">What we do</p>
        <h3 className="mt-3 text-3xl md:text-4xl font-bold text-white">
          Solutions designed for reliability and safety
        </h3>
        <p className="mt-2 max-w-2xl text-sm md:text-base text-slate-300">
          Explore our key solution areas—built for real industrial field requirements.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {ITEMS.map((x) => (
            <WhatWeDoCard key={x.title} {...x} />
          ))}
        </div>
      </Container>
    </section>
  );
}
