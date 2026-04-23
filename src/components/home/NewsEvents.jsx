import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Container from "../common/Container.jsx";
import News1 from '../../assets/news/news_1.jpg';
import News2 from '../../assets/news/news_2.jpg';
import News3 from '../../assets/news/news_3.jpg';
import News4 from '../../assets/news/news_4.jpg';
import News5 from '../../assets/news/news_5.jpg';

console.log("News1 URL:", News1);

const NEWS = [
  {
    title: "Mr. Maniymuthu visited the IEEE PES GTD Asia 2025",
    date: "December 1, 2025",
    author: "Marlbo Admin",
    category: "Event",
    image: News1,
    href: "https://www.marlbo.net/mr-maniymuthu-visited-the-ieee-pes-gtd-asia-2025/",
    featured: true,
  },
  {
    title: "Marlbo Year-End Sale 2025 — A Successful Finale",
    date: "November 30, 2025",
    author: "Marlbo Admin",
    category: "Event • Seminar",
    image: News2,
    href: "https://www.marlbo.net/marlbo-year-end-sale-2025-a-successful-finale-to-an-exceptional-year/",
  },
  {
    title: "Technical Seminar Series 2025: Strengthening Skills",
    date: "November 29, 2025",
    author: "Marlbo Admin",
    category: "Seminar & Workshop",
    image: News3,
    href: "https://www.marlbo.net/marlbo-technical-seminar-series-2025-strengthening-skills-inspiring-innovation/",
  },
  {
    title: "Mr. Maniymuthu’s productive visit to Europe",
    date: "November 25, 2025",
    author: "Marlbo Admin",
    category: "Ceremony • Logistic",
    image: News4,
    href: "https://www.marlbo.net/mr-maniymuthus-productive-visit-to-europe/",
  },
  {
    title: "A+A Exhibition 2025 in Germany",
    date: "November 10, 2025",
    author: "Marlbo Admin",
    category: "Event • Logistic",
    image: News5,
    href: "https://www.marlbo.net/aa-exhibition-2025-in-germany/",
  },
];

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-200 ring-1 ring-white/10">
      {children}
    </span>
  );
}

function NewsCard({ item, variant = "small" }) {
  const isBig = variant === "big";

  return (
    <motion.a
      href={item.href}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -4 }}
      className={[
        "group relative isolate block overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm",
        "transition-all duration-300 hover:border-sky-400/30 hover:shadow-[0_0_50px_rgba(56,189,248,0.15)]",
        isBig ? "min-h-[420px]" : "min-h-[220px]",
      ].join(" ")}
    >
     <div className="absolute inset-0">
  <img
    src={item.image}
    alt={item.title}
    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
    loading={isBig ? "eager" : "lazy"}
    fetchPriority={isBig ? "high" : "auto"}
    onError={(e) => {
      // fallback if News1 fails
      e.currentTarget.src = "/hero-fallback.jpg";
    }}
  />

  {/* overlay */}
  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />

  {/* subtle blue glow on hover */}
  <div className="absolute -inset-16 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100 bg-sky-500/15" />
</div>


      {/* content */}
      <div className="relative z-10 flex h-full flex-col justify-end p-5">
        <div className="flex items-center justify-between gap-3">
          <Badge>{item.category}</Badge>

          <span className="inline-flex items-center gap-1 text-xs text-slate-300">
            <ArrowUpRight className="h-4 w-4 text-sky-300 opacity-0 transition group-hover:opacity-100" />
          </span>
        </div>

        <h3
          className={[
            "mt-3 font-bold text-white leading-snug",
            isBig ? "text-xl md:text-2xl" : "text-base md:text-lg",
          ].join(" ")}
        >
          {item.title}
        </h3>

        <p className="mt-2 text-xs md:text-sm text-slate-300">
          {item.date} • by <span className="text-slate-200">{item.author}</span>
        </p>

        {isBig && (
          <p className="mt-3 text-sm text-slate-300 max-w-xl">
            Highlights from our latest activities, exhibitions, and technical sessions—explore what’s new at Marlbo.
          </p>
        )}
      </div>
    </motion.a>
  );
}

export default function NewsEvents() {
  const featured = NEWS.find((n) => n.featured) || NEWS[0];
  const rest = NEWS.filter((n) => n !== featured).slice(0, 4);

  return (
    <section
      id="news-events"
      className="relative overflow-hidden border-t border-white/10 bg-[#020a1a] py-14 md:py-16"
    >
      {/* background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-[#020a1a]/35 to-black/55" />
        <div className="absolute -top-24 left-1/2 h-72 w-[52rem] -translate-x-1/2 rounded-full bg-sky-500/12 blur-3xl" />
      </div>

      <Container>
        <div className="relative z-10">
          <p className="text-sky-300 font-semibold">News & Events</p>
          <h3 className="mt-3 text-3xl md:text-4xl font-bold text-white">
            Latest News
          </h3>
          <p className="mt-2 text-sm md:text-base text-slate-300 max-w-2xl">
            Stay updated with our events, exhibitions, seminars, and company updates.
          </p>

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {/* big featured */}
            <div className="lg:col-span-6">
              <NewsCard item={featured} variant="big" />
            </div>

            {/* small grid */}
            <div className="lg:col-span-6 grid gap-5 sm:grid-cols-2">
              {rest.map((item) => (
                <NewsCard key={item.title} item={item} variant="small" />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
