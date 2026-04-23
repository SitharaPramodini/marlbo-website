import Container from "../common/Container.jsx";

export default function ContactCTA() {
  return (
    <section id="contact" className="py-16 bg-slate-950 border-t border-white/10">
      <Container>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
          <p className="text-sky-300 font-semibold">Contact Us</p>
          <h3 className="mt-3 text-3xl md:text-4xl font-bold text-white">
            Tell us what you need — we’ll help you choose the right solution
          </h3>
          <p className="mt-3 text-slate-300 max-w-2xl">
            Send your requirements. If the product is available online, we’ll direct you to buymarlbo.com.
            Otherwise, we’ll assist with a quote.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="mailto:info@marlbo.net"
              className="rounded-lg bg-sky-600 hover:bg-sky-500 px-6 py-3 font-semibold text-white transition"
            >
              Email Us
            </a>
            <a
              href="https://buymarlbo.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 px-6 py-3 font-semibold text-white transition"
            >
              Visit Store
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
