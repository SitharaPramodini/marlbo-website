import { useEffect, useState } from "react";
import { MapPin, Phone, Printer, Mail, Clock, Navigation } from "lucide-react";
import contactBg from "../assets/contact/contact-bg.jpg";

const CONTACT = {
  address: [
    "Marlbo Trading Company,",
    "24, Abdul Gaffoor Mawatha,",
    "Colombo – 03,",
    "Sri Lanka.",
  ],
  hours: "Monday - Friday 8:30AM – 5:30PM",
  phone: "011 2 576 999",
  fax: "011 2 577 872",
  email: "marlbo@sltnet.lk",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1980.42412948924!2d79.85159835544796!3d6.908741010552214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2590300fc7535%3A0xc103c3246cbb6239!2sMarlbo+Trading+Company!5e0!3m2!1sen!2slk!4v1525846119142",
};

function InfoCard({ title, icon: Icon, children }) {
  return (
    <div
      className="
        group relative overflow-hidden rounded-2xl
        border border-white/10
        bg-gradient-to-br from-white/8 via-sky-500/10 to-blue-700/10
        p-5 backdrop-blur
        transition-all duration-300
        hover:border-sky-400/35 hover:shadow-[0_0_45px_rgba(56,189,248,0.18)]
      "
    >
      <div className="pointer-events-none absolute -inset-10 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100 bg-sky-500/20" />
      <div className="pointer-events-none absolute left-5 right-5 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400/40 to-transparent" />

      <div className="relative flex items-start gap-3">
        <div className="mt-[2px] grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-500/12 ring-1 ring-white/10">
          <Icon className="h-5 w-5 text-sky-200" />
        </div>

        <div className="min-w-0">
          <p className="text-xs font-bold tracking-wide text-sky-200/90">
            {title.toUpperCase()}
          </p>
          <div className="mt-2 text-sm text-white/80">{children}</div>
        </div>
      </div>
    </div>
  );
}

/**
 * ✅ Letter-by-letter reveal: M → A → R → L → B → O
 * ✅ Loops forever
 * ✅ Medium-fast speed
 */
function MarlboTypeBloom() {
  const letters = ["M", "A", "R", "L", "B", "O"];

  const speedMs = 170;
  const startDelayMs = 280;
  const pauseAfterMs = 1200;

  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    let startTimeout;
    let intervalId;
    let loopTimeout;

    const start = () => {
      setVisibleCount(0);

      startTimeout = setTimeout(() => {
        intervalId = setInterval(() => {
          setVisibleCount((c) => {
            if (c >= letters.length) return c;
            return c + 1;
          });
        }, speedMs);
      }, startDelayMs);

      const finishAt = startDelayMs + speedMs * letters.length + 50;

      loopTimeout = setTimeout(() => {
        clearInterval(intervalId);
        setTimeout(() => start(), pauseAfterMs);
      }, finishAt);
    };

    start();

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(loopTimeout);
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="relative flex justify-center">
      <div className="relative select-none text-center">
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-40 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-3xl animate-[bloom_2.8s_ease-in-out_infinite]" />

        <div className="text-[11px] tracking-[0.45em] text-white/35">
          BRAND NAM
        </div>

        <div className="mt-2 flex items-baseline justify-center gap-1">
          {letters.map((ch, i) => (
            <span
              key={ch + i}
              className={[
                "text-4xl md:text-5xl font-black leading-none",
                "bg-gradient-to-r from-sky-200 via-white to-blue-200 bg-clip-text text-transparent",
                "drop-shadow-[0_0_18px_rgba(56,189,248,0.18)]",
                "transition-all duration-300",
                i < visibleCount
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-3 scale-[0.96]",
              ].join(" ")}
            >
              {ch}
            </span>
          ))}
        </div>

        <div className="mt-3 h-[1px] w-56 mx-auto bg-gradient-to-r from-transparent via-sky-400/35 to-transparent" />

        <style>{`
          @keyframes bloom {
            0%, 100% { transform: translate(-50%, -50%) scale(0.95); opacity: .35; }
            50%      { transform: translate(-50%, -50%) scale(1.12); opacity: .75; }
          }
        `}</style>
      </div>
    </div>
  );
}

export default function Contactus() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    alert(
      "Message prepared (frontend only). Connect this to your backend to send emails."
    );
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <main className="relative">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img
            src={contactBg}
            alt="Contact background"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-sky-500/25 via-blue-600/15 to-[#050a1a]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.15)_0%,rgba(0,0,0,0.65)_60%,rgba(0,0,0,0.9)_100%)]" />
        </div>

        <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 right-[-120px] h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-3xl" />

        {/* ✅ width increased */}
        <div className="relative mx-auto max-w-7xl px-4 py-24 md:py-32">
          <p className="text-sky-300 font-semibold mt-5">Contact</p>

          <h1 className="mt-3 text-3xl md:text-5xl font-extrabold">
            <span className="bg-gradient-to-r from-white via-sky-200 to-blue-200 bg-clip-text text-transparent">
              Contact Us
            </span>
          </h1>

          <p className="mt-4 max-w-3xl text-white/75">
            <span className="bg-gradient-to-r from-white/80 via-sky-200/80 to-blue-200/70 bg-clip-text text-transparent">
              Send us your requirement, request a quote, or ask anything about
              products/solutions.
            </span>
          </p>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]" />
            We respond during business hours
          </div>
        </div>
      </section>

      {/* Content */}
      {/* ✅ width increased */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left */}
          <div className="space-y-5">
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/8 via-sky-500/8 to-blue-700/10 p-6">
              <h2 className="text-xl font-bold text-white">Contact Details</h2>
              <p className="mt-1 text-sm text-white/60">
                Reach us using the details below.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <InfoCard title="Address" icon={MapPin}>
                  <div className="space-y-1">
                    {CONTACT.address.map((x) => (
                      <p key={x}>{x}</p>
                    ))}
                  </div>
                </InfoCard>

                <InfoCard title="Business Hours" icon={Clock}>
                  <p className="font-semibold text-white/90">{CONTACT.hours}</p>
                </InfoCard>

                <InfoCard title="Phone" icon={Phone}>
                  <p className="font-semibold text-white/90">{CONTACT.phone}</p>
                </InfoCard>

                <InfoCard title="Fax" icon={Printer}>
                  <p className="font-semibold text-white/90">{CONTACT.fax}</p>
                </InfoCard>

                <InfoCard title="Email" icon={Mail}>
                  <a
                    className="font-semibold text-sky-300 hover:text-sky-200"
                    href={`mailto:${CONTACT.email}`}
                  >
                    {CONTACT.email}
                  </a>
                </InfoCard>

                <InfoCard title="Get Directions" icon={Navigation}>
                  <a
                    className="font-semibold text-sky-300 hover:text-sky-200"
                    href="https://www.google.com/maps/search/?api=1&query=Marlbo+Trading+Company"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open in Google Maps
                  </a>
                </InfoCard>
              </div>
            </div>

            {/* Map */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10">
              <div className="pointer-events-none absolute -inset-[2px] rounded-3xl opacity-70">
                <div
                  className="
                    absolute inset-0 rounded-3xl
                    bg-[conic-gradient(from_180deg,rgba(56,189,248,0.0),rgba(56,189,248,0.55),rgba(37,99,235,0.0),rgba(99,102,241,0.35),rgba(56,189,248,0.0))]
                    blur-[2px]
                  "
                />
              </div>

              <div className="relative rounded-3xl bg-gradient-to-br from-white/6 via-sky-500/8 to-blue-700/10">
                <div className="p-5">
                  <h3 className="text-lg font-bold text-white">Locate Us</h3>
                  <p className="mt-1 text-sm text-white/60">
                    Google map location.
                  </p>
                </div>

                <div className="h-[360px] w-full">
                  <iframe
                    title="Marlbo Location"
                    src={CONTACT.mapEmbed}
                    width="100%"
                    height="100%"
                    loading="lazy"
                    style={{ border: 0 }}
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/8 via-sky-500/10 to-blue-700/12 p-6 backdrop-blur">
            <div className="pointer-events-none absolute -inset-24 bg-sky-500/10 blur-3xl" />

            <h2 className="relative text-xl font-bold text-white">
              Send a Message
            </h2>
            <p className="relative mt-1 text-sm text-white/60">
              Fill the form and we’ll get back to you.
            </p>

            <form onSubmit={onSubmit} className="relative mt-6 space-y-4">
              <div>
                <label className="text-sm font-semibold text-white/80">
                  Name
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  required
                  placeholder="Type your name"
                  className="
                    mt-2 w-full rounded-xl border border-white/10
                    bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40
                    outline-none focus:border-sky-400/45
                    focus:shadow-[0_0_25px_rgba(56,189,248,0.14)]
                  "
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-white/80">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  required
                  placeholder="Type your email"
                  className="
                    mt-2 w-full rounded-xl border border-white/10
                    bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40
                    outline-none focus:border-sky-400/45
                    focus:shadow-[0_0_25px_rgba(56,189,248,0.14)]
                  "
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-white/80">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  required
                  rows={6}
                  placeholder="Type your message"
                  className="
                    mt-2 w-full resize-none rounded-xl border border-white/10
                    bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40
                    outline-none focus:border-sky-400/45
                    focus:shadow-[0_0_25px_rgba(56,189,248,0.14)]
                  "
                />
              </div>

              <button
                type="submit"
                className="
                  w-full rounded-xl
                  bg-gradient-to-r from-sky-400 via-blue-600 to-indigo-600
                  px-5 py-3 text-sm font-bold text-white
                  shadow-[0_10px_35px_rgba(37,99,235,0.25)]
                  hover:opacity-95 transition
                "
              >
                Send Message
              </button>

              {/* ✅ Marlbo animation BELOW button */}
              <div className="pt-25">
                <MarlboTypeBloom />
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
