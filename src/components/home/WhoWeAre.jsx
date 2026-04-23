import { motion } from "framer-motion";
import Container from "../common/Container.jsx";

export default function WhoWeAre() {
  return (
    <section id="about" className="py-16 bg-slate-950">
      <Container>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="text-sky-300 font-semibold"
        >
          Who we are
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mt-3 text-3xl md:text-5xl font-bold text-white"
        >
          A trusted tools & solutions supplier for industry professionals
        </motion.h2>
        <p className="mt-4 text-slate-300 text-lg max-w-3xl">
          marlbo.net is the brand and technical authority hub for Marlbo Trading Company. All online purchases are handled on{" "}
          <span className="text-white font-semibold">buymarlbo.com</span>.
        </p>
      </Container>
    </section>
  );
}
