// Footer.jsx
import {
  Facebook,
  Youtube,
  Twitter,
  Instagram,
  Linkedin,
  Clock,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import Container from "../common/Container.jsx";

// ✅ correct path based on your folder structure
import footerBgVideo from "../../assets/footer/footerbg.mp4";

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/marlbotradingcompany/",
    Icon: Facebook,
    bg: "#1877F2",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCsM8pSoJLYKdqkVE5LBjOnQ",
    Icon: Youtube,
    bg: "#FF0000",
  },
  {
    label: "Twitter",
    href: "https://twitter.com/companymarlbo?lang=en",
    Icon: Twitter,
    bg: "#1DA1F2",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/marlbotradingcompany/",
    Icon: Instagram,
    bg: "#C13584",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/marlbo-trading-company-colombo-sri-lanka-105938150/",
    Icon: Linkedin,
    bg: "#0A66C2",
  },
];

function CardShell({ children }) {
  return (
    <div
      className="
        group relative h-full overflow-hidden rounded-2xl
        border border-white/10
        bg-gradient-to-br from-white/10 via-sky-500/10 to-blue-700/15
        p-6 backdrop-blur-md
        transition-all duration-300
        hover:border-sky-400/35 hover:shadow-[0_0_55px_rgba(56,189,248,0.18)]
      "
    >
      {/* soft glow wash */}
      <div className="pointer-events-none absolute -inset-20 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100 bg-sky-500/15" />
      {/* top highlight line */}
      <div className="pointer-events-none absolute left-6 right-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400/45 to-transparent" />

      <div className="relative">{children}</div>
    </div>
  );
}

function InfoRow({ Icon, children }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl bg-sky-500/12 ring-1 ring-white/10">
        <Icon className="h-4 w-4 text-sky-300" />
      </span>
      <div className="text-sm text-slate-200">{children}</div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer
      id="footer-main"
      className="relative isolate overflow-hidden border-t border-white/10"
    >
      {/* ✅ Background Video (NO negative z-index) */}
      <div className="absolute inset-0 z-0">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src={footerBgVideo} type="video/mp4" />
        </video>

        {/* ✅ overlays (make it visible, not too dark) */}
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-sky-500/15 via-blue-600/10 to-slate-950/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.16)_0%,rgba(0,0,0,0.65)_55%,rgba(0,0,0,0.88)_100%)]" />
      </div>

      {/* subtle footer glows */}
      <div className="pointer-events-none absolute -top-44 left-1/2 z-[1] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-sky-500/12 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-52 right-[-140px] z-[1] h-[420px] w-[420px] rounded-full bg-blue-600/12 blur-3xl" />

      {/* ✅ Content ABOVE video */}
      <div className="relative z-10">
        <Container>
          <div className="grid gap-6 py-12 md:grid-cols-3 items-stretch">
            {/* 1) About + Social */}
            <CardShell>
              <div className="flex h-full flex-col">
                {/* NOTE: if this image is inside src/assets, import it like the video.
                   If it's in public/, then "/Marlbo-Logo.jpg" is fine. */}
                <img
                  src="/Marlbo-Logo.jpg"
                  alt="Marlbo Trading Company"
                  className="h-12 w-auto object-contain"
                />

                <p className="mt-4 text-sm leading-relaxed text-slate-200/85">
                  Marlbo Trading Company is a reputed company for importing and
                  distributing of Electrical Equipment in Sri Lanka for over two
                  decades.
                </p>

                <div className="mt-6">
                  <h4 className="text-sm font-bold tracking-wide text-white">
                    WE&apos;RE SOCIAL
                  </h4>

                  <div className="mt-3 flex flex-wrap gap-3">
                    {SOCIALS.map(({ label, href, Icon, bg }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label}
                        title={label}
                        className="
                          group grid h-14 w-14 place-items-center rounded-md
                          shadow-md transition-transform duration-200 hover:scale-105
                          ring-1 ring-white/10
                        "
                        style={{ backgroundColor: bg }}
                      >
                        <Icon className="h-7 w-7 text-white" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="mt-auto" />
              </div>
            </CardShell>

            {/* 2) Facebook */}
            <CardShell>
              <div className="flex h-full flex-col">
                <h4 className="text-sm font-bold tracking-wide text-white">
                  LIKE US ON FACEBOOK
                </h4>

                <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-black/25">
                  <iframe
                    title="Marlbo Facebook Page"
                    className="h-[340px] w-full"
                    style={{ border: "none", overflow: "hidden" }}
                    scrolling="no"
                    frameBorder="0"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fmarlbotradingcompany%2F&tabs=timeline&width=380&height=340&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true"
                  />
                </div>

                <div className="mt-auto" />
              </div>
            </CardShell>

            {/* 3) Company Info + Map */}
            <CardShell>
              <div className="flex h-full flex-col">
                <h4 className="text-sm font-bold tracking-wide text-white">
                  COMPANY INFO
                </h4>

                <div className="mt-4 space-y-3">
                  <InfoRow Icon={Clock}>
                    Monday - Friday{" "}
                    <span className="text-slate-200/85">8:30AM – 5:30PM</span>
                  </InfoRow>

                  <InfoRow Icon={Phone}>
                    <a
                      href="tel:0112576999"
                      className="text-slate-200 hover:text-sky-200"
                    >
                      0112 576 999
                    </a>
                  </InfoRow>

                  <InfoRow Icon={Mail}>
                    <a
                      href="mailto:marlbo@sltnet.lk"
                      className="text-slate-200 hover:text-sky-200"
                    >
                      marlbo@sltnet.lk
                    </a>
                  </InfoRow>
                </div>

                <div className="mt-6">
                  <h4 className="text-sm font-bold tracking-wide text-white">
                    LOCATE US
                  </h4>

                  <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-black/25">
                    <iframe
                      title="Marlbo Location Map"
                      className="h-[140px] w-full"
                      style={{ border: 0 }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.850658878073!2d79.85019771477282!3d6.908454495008243!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2590300fc7535%3A0xc103c3246cbb6239!2sMarlbo%20Trading%20Company!5e0!3m2!1sen!2slk!4v1582626562812!5m2!1sen!2slk"
                      allowFullScreen
                    />
                  </div>

                  <div className="mt-3 flex items-start gap-2 text-xs text-slate-300/80">
                    <MapPin className="mt-0.5 h-4 w-4 text-sky-300" />
                    <span>Colombo, Sri Lanka</span>
                  </div>
                </div>

                <div className="mt-auto" />
              </div>
            </CardShell>
          </div>

          <div className="border-t border-white/10 py-5 text-center text-xs text-slate-300/75">
            © {new Date().getFullYear()} Marlbo Trading Company. All rights
            reserved.
          </div>
        </Container>
      </div>
    </footer>
  );
}
