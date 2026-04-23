import { useState } from "react";
import { motion } from "framer-motion";
import Container from "../common/Container.jsx";
import CSRActivitiesModal from "../../models/CSRActivitiesModal.jsx"; // ✅ adjust path if needed

const CARDS = [
  {
    title: "News & Events",
    desc: "Latest updates, exhibitions, launches, and announcements.",
    type: "accordion",
  },
  {
    title: "CSR Activities",
    desc: "Community programs and responsibility initiatives.",
    type: "modal",
  },
  {
    title: "Company Background",
    desc: "Our story, mission, and approach to solutions.",
    type: "accordion",
  },
  {
    title: "Milestones / Achievements",
    desc: "Key moments that shaped Marlbo’s journey.",
    type: "accordion",
  },
];

export default function DynamicCards() {
  const [csrOpen, setCsrOpen] = useState(false);

  return (
    <>
      <section
        id="news-events"
        className="py-16 bg-slate-950 border-t border-white/10"
      >
        <Container>
          <p className="text-sky-300 font-semibold">Company Highlights</p>
          <h3 className="mt-3 text-3xl md:text-4xl font-bold text-white">
            News, CSR, milestones and more
          </h3>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {CARDS.map((c) => {
              // ✅ OPTION 2: CSR opens modal
              if (c.type === "modal") {
                return (
                  <motion.button
                    key={c.title}
                    type="button"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    onClick={() => setCsrOpen(true)}
                    className="
                      group text-left rounded-2xl border border-white/10 bg-white/5 p-5
                      hover:border-sky-400/40 transition relative overflow-hidden
                    "
                  >
                    {/* blue edge glow */}
                    <div className="pointer-events-none absolute -inset-[2px] opacity-0 group-hover:opacity-70 transition">
                      <div className="absolute inset-0 rounded-2xl bg-[conic-gradient(from_180deg,rgba(56,189,248,0.0),rgba(56,189,248,0.55),rgba(37,99,235,0.0),rgba(99,102,241,0.35),rgba(56,189,248,0.0))] blur-[2px]" />
                    </div>

                    <div className="relative flex items-center justify-between">
                      <span className="text-white font-semibold text-xl">
                        {c.title}
                      </span>
                      <span className="text-sky-300 transition group-hover:translate-x-1">
                        →
                      </span>
                    </div>

                    <p className="relative mt-3 text-slate-300">{c.desc}</p>

                    <p className="relative mt-4 text-xs text-white/50">
                      Click to open CSR model
                    </p>
                  </motion.button>
                );
              }

              // ✅ keep others as your accordion (details)
              return (
                <motion.details
                  key={c.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-5 hover:border-sky-400/40 transition"
                >
                  <summary className="cursor-pointer list-none flex items-center justify-between">
                    <span className="text-white font-semibold text-xl">
                      {c.title}
                    </span>
                    <span className="text-sky-300 group-open:rotate-180 transition">
                      ⌄
                    </span>
                  </summary>
                  <p className="mt-3 text-slate-300">{c.desc}</p>
                </motion.details>
              );
            })}
          </div>

          <p className="mt-4 text-xs text-slate-400">
            (Later: make these CMS-managed blocks — current is ready for CMS
            integration.)
          </p>
        </Container>
      </section>

      {/* ✅ Modal mounted here */}
      <CSRActivitiesModal open={csrOpen} onClose={() => setCsrOpen(false)} />
    </>
  );
}
