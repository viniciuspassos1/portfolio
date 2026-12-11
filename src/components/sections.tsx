import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import armorImage from "@/assets/hero-armor.png";
import portraitImage from "@/assets/hero-boneco.png";
import irisLeft from "@/assets/iris-L.png";
import irisRight from "@/assets/iris-R.png";
import { AnimatedText, FadeIn } from "@/components/effects";
import { PortraitTrail } from "@/components/portrait-trail";
import { HERO_ROLES, LINKEDIN, NAV_LINKS, WHATSAPP } from "@/content";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.46 9.48-9.46 2.53 0 4.9.99 6.69 2.78a9.4 9.4 0 0 1 2.77 6.69c0 5.22-4.25 9.46-9.46 9.46Zm8.05-17.52A11.32 11.32 0 0 0 12.04.65C5.77.65.66 5.75.66 12.03c0 2.01.52 3.97 1.52 5.69L.57 23.6l6.03-1.58a11.36 11.36 0 0 0 5.43 1.38h.01c6.27 0 11.38-5.1 11.38-11.38 0-3.04-1.18-5.9-3.33-8.04Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function ContactButton({ inverse = false }: { inverse?: boolean }) {
  return (
    <a
      href={LINKEDIN}
      target="_blank"
      rel="noreferrer"
      className={`btn-cta ${inverse ? "btn-cta--inverse" : ""} inline-block rounded-md px-8 py-3 text-xs font-semibold uppercase tracking-widest transition-transform hover:scale-[1.02] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base`}
    >
      Fale comigo
    </a>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <header className="fixed inset-x-0 top-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-5xl">
      <div className="flex items-center justify-between rounded-full border border-white/10 bg-black/75 px-5 py-3 shadow-[0_8px_32px_rgb(0_0_0/35%)] backdrop-blur-xl sm:px-7">
        <a
          href="#contato"
          className="inline-flex items-center gap-2.5 rounded-full border border-ember/35 bg-black/70 px-4 py-2 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-white/85 transition-colors hover:border-ember sm:text-xs"
        >
          <span aria-hidden="true" className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember/60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
          </span>
          Disponível para projetos
        </a>
        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={`text-xs font-medium uppercase tracking-[0.16em] transition-colors hover:text-ember ${
                href === "#contato"
                  ? "rounded-full border border-ember/50 px-4 py-2 text-ember"
                  : "text-white/65"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition-colors hover:border-ember hover:text-ember md:hidden"
        >
          {menuOpen ? (
            <X aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Navegação principal"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            {...(!shouldReduceMotion && { exit: { opacity: 0, y: -8 } })}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
            className="mt-2 flex flex-col gap-1 rounded-3xl border border-white/10 bg-black/90 p-3 shadow-xl backdrop-blur-xl md:hidden"
          >
            {NAV_LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white/75 transition-colors hover:bg-white/5 hover:text-ember"
              >
                {label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

/* O retrato permanece estático, com as íris fixas no lugar. */
function DataCharacter() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      {...(!shouldReduceMotion && {
        animate: { y: [0, -7, 0] },
        transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
      })}
    >
      <div className="relative h-full w-full">
        <svg
          viewBox="0 -50 640 627"
          role="img"
          aria-label="Retrato de Vinicius Passos"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <clipPath id="eye-clip-left">
              <ellipse cx="267.5" cy="208.7" rx="21" ry="10.5" />
            </clipPath>
            <clipPath id="eye-clip-right">
              <ellipse cx="368" cy="208" rx="22" ry="10.5" />
            </clipPath>
          </defs>
          <image href={portraitImage} width="640" height="577" />
          {/* íris originais do boneco */}
          <g clipPath="url(#eye-clip-left)">
            <image href={irisLeft} x="254" y="193" width="30" height="30" />
          </g>
          <g clipPath="url(#eye-clip-right)">
            <image href={irisRight} x="352" y="193" width="30" height="30" />
          </g>
        </svg>
        <PortraitTrail altSrc={armorImage} />
      </div>
    </motion.div>
  );
}

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const heading = "Vinicius Passos";
  const [roleIndex, setRoleIndex] = useState(0);
  const currentRole = HERO_ROLES[roleIndex] ?? HERO_ROLES[0] ?? "Engenheiro de Dados";

  useEffect(() => {
    if (shouldReduceMotion) return;

    const intervalId = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % HERO_ROLES.length);
    }, 3200);

    return () => window.clearInterval(intervalId);
  }, [shouldReduceMotion]);

  const headingVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: shouldReduceMotion ? 0 : 0.2,
        staggerChildren: shouldReduceMotion ? 0 : 0.035,
      },
    },
  };
  const letterVariants = {
    hidden: {
      opacity: 0,
      y: 22,
      filter: "blur(4px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: shouldReduceMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] scroll-mt-24 flex-col overflow-x-clip border-t border-border"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-6 px-6 pb-8 pt-28 sm:px-10 sm:pt-32 md:px-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-10 lg:pb-12 lg:pt-32">
        <div className="relative z-20 flex flex-col items-start">
          <motion.h1
            aria-label={heading}
            variants={headingVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            className="mt-3 flex flex-col items-start text-left text-[clamp(4rem,11vw,9.5rem)] font-black uppercase leading-[0.82] tracking-[-0.065em] text-white"
          >
            {heading.split(" ").map((word) => (
              <span key={word} aria-hidden="true" className="inline-flex whitespace-nowrap">
                {word.split("").map((letter, letterIndex) => (
                  <motion.span
                    key={`${letter}-${letterIndex}`}
                    variants={letterVariants}
                    className={`inline-block ${word === "Passos" ? "text-ember" : ""}`}
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h1>

          <FadeIn delay={0.35} y={16}>
            <div className="mt-6 flex items-center gap-3 sm:mt-8">
              <span aria-hidden="true" className="h-px w-8 bg-ember sm:w-12" />
              <div className="min-h-7">
                <AnimatePresence initial={false} mode="wait">
                  <motion.p
                    key={currentRole}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    {...(!shouldReduceMotion && { exit: { opacity: 0, y: -8 } })}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: "easeOut" }}
                    className="text-sm font-semibold uppercase leading-snug tracking-[0.12em] text-white/80 sm:text-base"
                  >
                    {currentRole}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </FadeIn>

          <p className="mt-5 text-xs font-medium uppercase tracking-[0.18em] text-ember sm:text-sm">
            Dados · Sistemas · Agentes de IA
          </p>

          <FadeIn delay={0.5} y={18}>
            <p className="mt-5 max-w-[480px] text-sm leading-relaxed text-foreground/70 sm:text-base">
              Desenvolvimento de sistemas personalizados que integram sites, gestão e análise
              financeira, automações e agentes de IA para otimizar processos, gerar insights e
              facilitar decisões.
            </p>
          </FadeIn>

          <div className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologias em destaque">
            {["Python", "SQL", "Power BI", "n8n", "IA"].map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-border px-3 py-1.5 text-[0.65rem] font-medium uppercase tracking-wider text-white/70 sm:text-xs"
              >
                {technology}
              </span>
            ))}
          </div>

          <a
            href="#projetos"
            className="mt-8 inline-flex min-h-11 items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-ember"
          >
            Explore meus projetos
            <ArrowDown aria-hidden="true" className="h-4 w-4 text-ember" />
          </a>
        </div>

        <FadeIn
          delay={0.3}
          y={24}
          className="relative z-10 mx-auto w-[min(78vw,440px)] lg:ml-auto lg:w-full lg:max-w-[540px]"
        >
          <DataCharacter />
        </FadeIn>
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */
export function About() {
  return (
    <section
      id="sobre"
      className="relative z-10 grid min-h-[80vh] scroll-mt-24 items-center gap-12 border-t border-border px-6 py-24 sm:px-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:px-14"
    >
      <FadeIn y={40}>
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-ember">
            Perfil profissional
          </p>
          <h2
            className="hero-heading font-black uppercase leading-[0.9] tracking-[-0.06em]"
            style={{ fontSize: "clamp(3.5rem, 8vw, 7.5rem)" }}
          >
            Sobre mim
          </h2>
        </div>
      </FadeIn>
      <div className="flex flex-col items-start gap-8">
        <AnimatedText
          className="max-w-[680px] text-base font-medium leading-relaxed text-white/75 sm:text-lg"
          text="Formado em Análise e Desenvolvimento de Sistemas, com pós-graduação em Ciência de Dados e Inteligência Artificial. Transformo dados em insights estratégicos, desenvolvo automações inteligentes e soluções tecnológicas que otimizam processos e impulsionam resultados. Uno análise de dados, desenvolvimento de sistemas e inteligência artificial para transformar informações em oportunidades e desafios em soluções."
        />
        <FadeIn>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}

export function ClosingCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    ["rgba(0, 0, 0, 0)", "rgba(26, 8, 13, 0.84)", "rgba(26, 8, 13, 0.84)", "rgba(0, 0, 0, 0)"],
  );

  return (
    <motion.section
      ref={sectionRef}
      id="contato"
      aria-labelledby="closing-title"
      style={{ backgroundColor: shouldReduceMotion ? "rgba(26, 8, 13, 0.84)" : backgroundColor }}
      className="flex min-h-[55vh] flex-col items-center justify-center gap-8 px-5 py-20 text-center sm:px-8 md:min-h-[65vh] md:py-28"
    >
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/55">Contato</p>
      <h2
        id="closing-title"
        className="font-black uppercase leading-none tracking-tight text-white"
        style={{ fontSize: "clamp(2.5rem, 8vw, 120px)" }}
      >
        Vamos conversar?
      </h2>
      <p className="max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
        Quer conversar sobre dados, tecnologia ou um novo projeto? Entre em contato.
      </p>
      <div className="flex w-full max-w-md flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:justify-center">
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
          className="btn-cta btn-cta--inverse inline-flex items-center justify-center gap-3 rounded-md px-8 py-3 text-xs font-semibold uppercase tracking-widest transition-transform hover:scale-[1.02] sm:px-10 sm:py-3.5 sm:text-sm md:py-4 md:text-base"
        >
          <WhatsAppIcon className="size-5" />
          WhatsApp
        </a>
        <a
          href={LINKEDIN}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-3 rounded-md border border-white/35 px-8 py-3 text-xs font-semibold uppercase tracking-widest text-white transition-[transform,border-color,background-color] hover:scale-[1.02] hover:border-white hover:bg-white/5 sm:px-10 sm:py-3.5 sm:text-sm md:py-4 md:text-base"
        >
          <LinkedInIcon className="size-5" />
          LinkedIn
        </a>
      </div>
      <p className="mt-8 text-sm text-white/70">
        © 2026 André Vinícius de Oliveira Passos · Salvador, BA
      </p>
    </motion.section>
  );
}
