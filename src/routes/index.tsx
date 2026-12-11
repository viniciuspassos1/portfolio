import { createFileRoute } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { ScrollContours } from "@/components/effects";
import { Projects } from "@/components/portfolio";
import { About, ClosingCTA, Hero, SiteHeader } from "@/components/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vinicius Passos — Engenheiro de Dados" },
      {
        name: "description",
        content: "Análise de dados, automação com n8n, Python, SQL, Power BI e IA. Salvador, BA.",
      },
      { property: "og:title", content: "Vinicius Passos — Engenheiro de Dados" },
      {
        property: "og:description",
        content: "Transformo dados em decisões e processos em automações inteligentes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  return (
    <main className="min-h-screen" style={{ overflowX: "clip" }}>
      <ScrollContours />
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-ember"
        style={{ scaleX: shouldReduceMotion ? 0 : scrollYProgress }}
      />
      <SiteHeader />
      <Hero />
      <About />
      <Projects />
      <ClosingCTA />
    </main>
  );
}
