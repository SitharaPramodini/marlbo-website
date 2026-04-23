import Container from "./Container.jsx";

export default function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="py-14 md:py-20">
      <Container>
        <div className="max-w-3xl">
          {title && <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{title}</h2>}
          {subtitle && <p className="mt-2 text-slate-600">{subtitle}</p>}
        </div>
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  );
}
