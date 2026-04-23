import { useMemo, useState } from "react";
import { X, Play, Shield, Lightbulb, Wrench, Activity, Anchor, Zap } from "lucide-react";
import Container from "../components/common/Container.jsx";
import JsonLd from "../components/common/JsonLd.jsx";
import Thumbimg from "../assets/about/thumb.jpg";
import Abouthero from "../assets/about/about_hero.jpg";

function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center">
      <h2 className="text-xl md:text-2xl font-bold text-white">{title}</h2>
      {subtitle ? <p className="mt-2 text-sm md:text-base text-slate-300">{subtitle}</p> : null}
    </div>
  );
}

function ResponsiveIframe({ src, title = "YouTube video" }) {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-black/30 shadow-xl">
      <div className="relative pt-[56.25%]">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={src}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}

export default function About() {
  const [openVideo, setOpenVideo] = useState(false);

  // ✅ Change these if needed
  const corporateVideoUrl = "https://www.youtube.com/embed/rz1vrE3FC2w";
  const secondVideoUrl = "https://www.youtube.com/embed/SP5nHbNm_Rk";

  const activities = useMemo(
    () => [
      { icon: Shield, title: "Industrial Safety Equipment" },
      { icon: Lightbulb, title: "Commercial & Domestic Lighting" },
      { icon: Wrench, title: "Industrial Tools" },
      { icon: Activity, title: "Testing & Measuring Instruments" },
      { icon: Anchor, title: "Marine Cables, Accessories & Lighting" },
      { icon: Zap, title: "LV, MV & HV Switchgears & Components" },
    ],
    []
  );

  return (
    <main className="bg-slate-950 text-white">
      {/* ✅ SEO JSON-LD */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "About Us - Marlbo Trading Company",
          url: "https://www.marlbo.net/about",
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.marlbo.net/" },
              { "@type": "ListItem", position: 2, name: "About Us", item: "https://www.marlbo.net/about" },
            ],
          },
        }}
      />

        {/* ✅ Page Subheader (with background image) */}
  <section className="relative overflow-hidden border-b border-white/10 pt-30">
    {/* Background image */}
    <div
    className="absolute inset-0 bg-cover bg-center"
    style={{ backgroundImage: `url(${Abouthero})` }}
  />

  {/* Dark overlay for readability */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#020a1a]/65 to-slate-950/85" />

  {/* Soft blue glow */}
  <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[46rem] -translate-x-1/2 rounded-full bg-sky-500/18 blur-3xl" />

  <Container>
    <div className="relative py-10 md:py-14">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div className="mt-7">
          <nav className="text-sm text-slate-200/90">
            <a href="/" className="hover:text-white transition">
              Home
            </a>{" "}
            <span className="text-slate-300/60">/</span>{" "}
            <span className="text-white">About Us</span>
          </nav>

          <h1 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            About Us
          </h1>

          <p className="mt-2 max-w-2xl text-slate-200/90">
            Brand presence, solutions hub, and technical authority — while all purchases are handled on buymarlbo.com.
          </p>
        </div>

        <div className="hidden md:block text-right mt-8 mr-3">
       <div className="inline-flex items-center gap-2 rounded-full
                      border border-sky-400/30 bg-sky-600/25
                      px-4 py-2 text-sm text-slate-100 backdrop-blur
                      shadow-[0_0_22px_rgba(56,189,248,0.18)]">
        Established <span className="font-semibold text-white">1989</span> • Sri Lanka
      </div>
      </div>

      </div>
    </div>
  </Container>
</section>


      {/* ✅ WHO WE ARE + Corporate Video */}
      <section className="py-12 md:py-16 ">
        <Container>
          <div className="grid gap-6 md:grid-cols-12 ">
            {/* Left: Who we are */}
          <div className="md:col-span-4">
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
              {/* subtle gradient border + glow */}
              <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-sky-500/35 via-cyan-400/25 to-indigo-500/35 blur-2xl" />
              </div>

              {/* top highlight */}
              <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl" />

              {/* Header */}
              <div className="relative flex items-center gap-4">
                {/* badge */}
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/30 to-cyan-400/10 ring-1 ring-white/15">
                  <span className="text-[11px] font-extrabold tracking-widest text-sky-100">
                    WHO
                  </span>
                  {/* tiny pulse dot */}
                  <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.85)]" />
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wider text-sky-200/90">
                    ABOUT MARLBO
                  </p>
                  <h2 className="mt-0.5 text-xl font-extrabold text-white">
                    WE ARE
                  </h2>
                </div>
              </div>

              {/* Divider */}
              <div className="relative mt-5 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

              {/* Body */}
              <p className="relative mt-5 text-sm leading-relaxed text-slate-300">
                We, <span className="font-semibold text-white">Marlbo Trading Company</span>, are a leading trading company in Sri
                Lanka, established in <span className="font-semibold text-sky-200">1989</span> and specializing in the import of
                premium electrical equipment. We proudly represent renowned brands including{" "}
                <span className="font-semibold text-white">FLUKE</span> (USA), SensorLink (USA), Michaud (France), P&amp;B Weir (UK),
                ITL (UK), and HOSADA (Japan).
              </p>

              {/* bottom accent */}
              <div className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-sky-500/10 blur-3xl" />
            </div>
          </div>


            {/* Right: video thumbnail */}
            <div className="md:col-span-8">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/30 shadow-xl">
                {/* ✅ Put a thumbnail in: /public/about/thumb.png  */}
                <img
                  src={Thumbimg}
                  alt="Corporate Video"
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                <button
                  type="button"
                  onClick={() => setOpenVideo(true)}
                  className="group absolute inset-0 flex flex-col items-center justify-center"
                >
                  <span className="relative grid place-items-center h-16 w-16 rounded-full bg-sky-600/90 ring-2 ring-white/20 shadow-2xl shadow-sky-500/50 transition group-hover:scale-105">
                    <Play className="h-7 w-7 text-white translate-x-[1px]" />
                    <span className="absolute -inset-4 rounded-full bg-sky-500/25 blur-2xl opacity-80 group-hover:opacity-100 transition" />
                  </span>

                  <span className="mt-3 text-sm font-semibold text-white">Corporate Video</span>
                  <span className="text-xs text-slate-200">Click to play</span>
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ✅ Activities Grid */}
      <section className="py-12 md:py-16 border-t border-white/10">
        <Container>
          <SectionTitle title="OUR AREA OF ACTIVITY CAN BE CATEGORIZED AS FOLLOWS:" />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map(({ icon: Icon, title }) => (
          <div
            key={title}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#07122a]/55 p-6 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/35"
          >
           {/* ✅ DARK BLUE BLOOM (starts at icon, expands to card) */}
        <span className="pointer-events-none absolute left-1/2 top-10 h-16 w-16 -translate-x-1/2 rounded-full bg-sky-600 blur-xl opacity-0 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-[12]" />

        {/* ✅ Dark blue bloom ring (flower edge) */}
        <span className="pointer-events-none absolute left-1/2 top-10 h-16 w-16 -translate-x-1/2 rounded-full ring-2 ring-[#1e4fd6]/35 blur-[2px] opacity-0 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-[10]" />

        {/* ✅ Card border glow (dark blue) */}
        <span className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100 group-hover:shadow-[0_0_55px_rgba(11,42,111,0.45)]" />


            {/* ICON CIRCLE */}
            <div className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-sky-600/25 ring-1 ring-sky-300/40 shadow-[0_0_25px_rgba(56,189,248,0.20)] transition duration-300 group-hover:ring-sky-200/70 group-hover:shadow-[0_0_55px_rgba(56,189,248,0.55)]">
              <Icon className="h-8 w-8 text-white drop-shadow-[0_0_14px_rgba(56,189,248,0.75)]" />
            </div>

            {/* TITLE */}
            <h3 className="relative mt-5 text-base font-extrabold tracking-wide text-white">
              {title}
            </h3>

            {/* optional helper text (remove if not needed) */}
            <p className="relative mt-2 text-sm text-slate-300/90">
              Reliable solutions for professional use
            </p>
          </div>
          ))}


          </div>
        </Container>
      </section>

      {/* ✅ Company background + embedded video */}
      <section className="py-12 md:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-xl md:text-2xl font-bold">Company Background</h2>

              <div className="mt-4 space-y-4 text-sm md:text-base leading-relaxed text-slate-300">
                <p>
                  As a registered vendor to government, semi-government institutions, utilities, and the private sector,
                  we are trusted to deliver reliable, high-quality products. The equipment we import and distribute is
                  exclusively sourced from reputable overseas manufacturers and suppliers, with whom we hold official
                  agency status — a core strength we have continuously upheld throughout our history.
                </p>

                <p>
                  In 2001, we established Marlbo Holdings (Pvt.) Ltd to address evolving market demands and contribute to
                  Sri Lanka’s infrastructure development. Our commitment is to deliver products that meet international
                  standards while introducing innovative solutions to the local market.
                </p>

                <p>
                  We have contributed to Sri Lanka’s rural electrification programs supported by the Government, World Bank,
                  Asian Development Bank, and other partners, and served as a preferred supplier for nationwide power projects.
                </p>

                <p>
                  Guided by quality, integrity, and service excellence, Marlbo continues to strengthen partnerships, empower
                  industries, and contribute to national development — delivering superior products and lasting impact.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ResponsiveIframe src={secondVideoUrl} title="Marlbo Video" />
            </div>
          </div>
        </Container>
      </section>

      {/* ✅ Vision & Mission */}
      <section className="py-12 md:py-16 border-t border-white/10">
        <Container>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8
                border-l-[6px] border-l-sky-500/90
                shadow-[inset_6px_0_0_rgba(56,189,248,0.15)]">

            <h2 className="text-xl font-bold">OUR VISION</h2>
            <p className="mt-2 text-sm md:text-base text-slate-300">
              To lead Sri Lanka’s power and utility, industrial and educational sector by delivering world-class products at
              competitive prices, unmatched service, and innovative solutions that empower customers and strengthen the nation’s future.
            </p>

            <h2 className="mt-8 text-xl font-bold">OUR MISSION</h2>
            <ul className="mt-3 list-disc pl-6 text-sm md:text-base text-slate-300 space-y-2">
              <li>To perform for our customers the highest level of quality services at fair and market competitive prices.</li>
              <li>To ensure the longevity of our company through repeat and referral business achieved by customer satisfaction.</li>
              <li>
              To maintain the highest levels of professionalism, integrity, honesty, and fairness in our relationships with our suppliers, professional associates, and customers. By employing and supporting motivated, flexible, and focused teams. We value the importance of our relationships and will continue to remain fair and true in our dealings with all employees, clients, vendors, and partners. Our clients count on our dependability, our drive, and our integrity. We take great pride in our accomplishments and build on them every day.
              </li>
            </ul>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-6">
            <p className="text-sm md:text-base text-slate-300">
              We are good corporate citizens and share our success with the community to make the world in which we work better than it was yesterday.
            </p>
            <p className="mt-2 text-sm md:text-base text-slate-300">
              We are also committed to encouraging social responsibility, whilst protecting the environment.
            </p>
          </div>
        </Container>
      </section>

      {/* ✅ Video Modal */}
      {openVideo && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4">
          <div className="w-full max-w-4xl rounded-2xl border border-white/10 bg-[#07122a] p-3 shadow-2xl">
            <div className="flex items-center justify-between px-2 py-2">
              <div className="text-sm font-semibold text-white">Corporate Video</div>
              <button
                type="button"
                onClick={() => setOpenVideo(false)}
                className="rounded-lg p-2 text-white/80 hover:bg-white/10 hover:text-white"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ResponsiveIframe src={corporateVideoUrl} title="Corporate Video" />
          </div>
        </div>
      )}
    </main>
  );
}
