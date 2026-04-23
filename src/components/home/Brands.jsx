import { motion } from "framer-motion";
import Container from "../common/Container.jsx";

import flukeLogo from "../../assets/brands_logo/Fluke.png";
import kyoritsuLogo from "../../assets/brands_logo/Kyoritsu.jpg";
import meggerLogo from "../../assets/brands_logo/Megger.png";
import flirLogo from "../../assets/brands_logo/Flir.png";
import extechLogo from "../../assets/brands_logo/Extech.png";
import vikingLogo from "../../assets/brands_logo/Viking.jpg";

const BRANDS = [
  { name: "Fluke",     logo: flukeLogo },
  { name: "Kyoritsu",  logo: kyoritsuLogo },
  { name: "Megger",    logo: meggerLogo },
  { name: "FLIR",      logo: flirLogo },
  { name: "Extech",    logo: extechLogo },
  { name: "Viking",    logo: vikingLogo },
];

function BrandCard({ name, logo }) {
  return (
    <div
      className="
        group relative flex items-center gap-4
        rounded-2xl border border-white/10 bg-white/[0.04]
        px-5 py-4 cursor-default select-none
        transition-all duration-200 ease-out
        hover:border-sky-500/40 hover:bg-sky-950/25
        hover:-translate-y-[3px]
        hover:shadow-[0_8px_28px_rgba(2,132,199,0.15)]
      "
    >
      {/* Logo box */}
      <div
        className="
          grid h-14 w-14 shrink-0 place-items-center
          rounded-xl bg-white ring-1 ring-black/10
          transition-all duration-200
          group-hover:ring-sky-400/20 group-hover:shadow-[0_0_14px_rgba(56,189,248,0.15)]
        "
      >
        <img
          src={logo}
          alt={`${name} logo`}
          className="h-10 w-10 object-contain transition-transform duration-200 group-hover:scale-105"
          loading="lazy"
          draggable="false"
        />
      </div>

      {/* Name + subtle label */}
      <div className="min-w-0">
        <h4 className="text-base font-semibold text-white leading-tight">
          {name}
        </h4>
        <p className="mt-0.5 text-xs text-slate-500 transition-colors duration-200 group-hover:text-sky-400/70">
          Authorized representative
        </p>
      </div>

      {/* Right arrow indicator — appears on hover */}
      <div className="ml-auto pl-2 opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
        <svg className="h-4 w-4 text-sky-400" fill="none" viewBox="0 0 16 16">
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

export default function Brands() {
  return (
    <section id="brands" className="py-14 md:py-16 bg-[#020a1a] border-t border-white/10">
      <Container>
        <p className="text-sky-400 text-sm font-semibold tracking-wide uppercase">Brands we represent</p>
        <h3 className="mt-3 text-3xl md:text-4xl font-bold text-white">
          Leading global manufacturers
        </h3>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {BRANDS.map((b, i) => (
            <motion.div
              key={b.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: i * 0.06, duration: 0.35, ease: "easeOut" }}
            >
              <BrandCard name={b.name} logo={b.logo} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}