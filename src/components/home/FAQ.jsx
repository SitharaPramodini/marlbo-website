import Container from "../common/Container.jsx";
import JsonLd from "../common/JsonLd.jsx";

const FAQS = [
  {
    q: "Do you sell products on marlbo.net?",
    a: "No. marlbo.net is for brand and technical information. Purchases are redirected to buymarlbo.com.",
  },
  {
    q: "How do I request a quote?",
    a: "Use the Request Quote option in products/solutions or send your requirement via Contact.",
  },
  {
    q: "Which brands do you represent?",
    a: "We represent brands like Fluke, Megger, Kyoritsu, FLIR, Extech and more.",
  },
];

function FAQItem({ q, a }) {
  return (
    <details
      className="
        group relative overflow-hidden rounded-2xl
        border border-white/10 bg-white/5 backdrop-blur-sm
        transition-all duration-300
        hover:border-sky-400/35 hover:shadow-[0_0_45px_rgba(56,189,248,0.10)]
        open:border-sky-400/45 open:bg-[#07122a]/60
      "
    >
      {/* subtle gradient + grid */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-cyan-500/6 to-indigo-500/10 opacity-60" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,rgba(255,255,255,0.10)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.10)_1px,transparent_1px)] [background-size:22px_22px]" />
      </div>

      {/* hover glow */}
      <div className="pointer-events-none absolute -inset-8 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.18),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(34,211,238,0.12),transparent_60%)]" />

      {/* Header */}
      <summary
        className="
          relative z-10 list-none cursor-pointer select-none
          px-5 py-5 md:px-6
          outline-none
        "
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-base md:text-lg font-semibold text-white leading-snug">
              {q}
            </p>
            <p className="mt-1 text-xs md:text-sm text-slate-400">
              Tap to view answer
            </p>
          </div>

          {/* Icon */}
          <div
            className="
              mt-0.5 shrink-0
              grid h-10 w-10 place-items-center rounded-xl
              border border-white/10 bg-black/25
              transition
              group-hover:border-sky-400/30 group-hover:bg-sky-500/10
            "
          >
            {/* plus/minus using css (no extra libs) */}
            <span className="relative block h-4 w-4">
              <span
                className="
                  absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 rounded
                  bg-sky-300/90
                "
              />
              <span
                className="
                  absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 rounded
                  bg-sky-300/90
                  transition-transform duration-300
                  group-open:scale-y-0
                "
              />
            </span>
          </div>
        </div>

        {/* thin divider line */}
        <div className="mt-4 h-px w-full bg-white/10 group-open:bg-white/0 transition" />
      </summary>

      {/* Body (smooth reveal) */}
      <div
        className="
          relative z-10
          px-5 pb-5 md:px-6 md:pb-6
          text-slate-300
        "
      >
        <div
          className="
            overflow-hidden
            max-h-0 opacity-0 translate-y-1
            transition-all duration-400
            group-open:max-h-40 group-open:opacity-100 group-open:translate-y-0
          "
        >
          <p className="text-sm md:text-base leading-relaxed">{a}</p>

          {/* small footer note line */}
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.65)]" />
            Need more help? Use Contact section.
          </div>
        </div>
      </div>

      {/* local css for details open state */}
      <style>{`
        /* remove default marker */
        summary::-webkit-details-marker { display: none; }

        /* Tailwind doesn't have group-open by default, so we emulate using [open] */
        details[open] .group-open\\:max-h-40 { max-height: 160px; }
        details[open] .group-open\\:opacity-100 { opacity: 1; }
        details[open] .group-open\\:translate-y-0 { transform: translateY(0); }
        details[open] .group-open\\:scale-y-0 { transform: scaleY(0); }
      `}</style>
    </details>
  );
}

export default function FAQ() {
  return (
    <section className="py-16 bg-[#020a1a] border-t border-white/10">
      <Container>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((x) => ({
              "@type": "Question",
              name: x.q,
              acceptedAnswer: { "@type": "Answer", text: x.a },
            })),
          }}
        />

        <p className="text-sky-300 font-semibold">FAQ</p>
        <h3 className="mt-3 text-3xl md:text-4xl font-bold text-white">
          Common questions
        </h3>
        <p className="mt-2 text-slate-300 max-w-2xl">
          Quick answers about Marlbo, purchasing, quotes, and brands.
        </p>

        <div className="mt-8 grid gap-4">
          {FAQS.map((x) => (
            <FAQItem key={x.q} q={x.q} a={x.a} />
          ))}
        </div>
      </Container>
    </section>
  );
}
