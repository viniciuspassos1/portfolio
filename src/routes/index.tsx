import { createFileRoute } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Database,
  FileText,
  Gauge,
  Maximize,
  Menu,
  Pause,
  Play,
  PlugZap,
  Volume2,
  VolumeX,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";
import { FadeIn, AnimatedText } from "@/components/motion";
import { PortraitTrail } from "@/components/portrait-trail";
import portraitImage from "@/assets/hero-boneco.png";
import armorImage from "@/assets/hero-armor.png";
import irisLeft from "@/assets/iris-L.png";
import irisRight from "@/assets/iris-R.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vinicius Passos — Analista de Sistemas & Dados" },
      { name: "description", content: "Análise de dados, automação com n8n, Python, SQL, Power BI e IA. Salvador, BA." },
      { property: "og:title", content: "Vinicius Passos — Analista de Sistemas & Dados" },
      { property: "og:description", content: "Transformo dados em decisões e processos em automações inteligentes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const LINKEDIN = "https://www.linkedin.com/in/andr%C3%A9-vin%C3%ADcius-de-oliveira-passos-7117b71b6/";

const WHATSAPP = `https://wa.me/5571988783142?text=${encodeURIComponent("Olá, Vinícius! Vi seu portfólio e gostaria de conversar.")}`;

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
    <a href={LINKEDIN} target="_blank" rel="noreferrer"
      className={`btn-cta ${inverse ? "btn-cta--inverse" : ""} inline-block rounded-md px-8 py-3 text-xs font-semibold uppercase tracking-widest transition-transform hover:scale-[1.02] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base`}>
      Fale comigo
    </a>
  );
}

function GhostButton({ label, href }: { label: string; href?: string | undefined }) {
  return (
    <a href={href ?? LINKEDIN} target="_blank" rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-2.5 text-sm font-medium uppercase tracking-widest text-foreground transition-colors hover:border-ember hover:text-ember sm:px-8 sm:py-3">
      {label} <ArrowUpRight className="h-4 w-4" />
    </a>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const links = [
    { href: "#inicio", label: "Início" },
    { href: "#sobre", label: "Sobre" },
    { href: "#projetos", label: "Portfólio" },
    { href: "#contato", label: "Contato" },
  ];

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
          {links.map(({ href, label }) => (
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
          {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Navegação principal"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
            className="mt-2 flex flex-col gap-1 rounded-3xl border border-white/10 bg-black/90 p-3 shadow-xl backdrop-blur-xl md:hidden"
          >
            {links.map(({ href, label }) => (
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
      animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
      transition={shouldReduceMotion ? undefined : { duration: 5, repeat: Infinity, ease: "easeInOut" }}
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
            <clipPath id="eye-clip-left"><ellipse cx="267.5" cy="208.7" rx="21" ry="10.5" /></clipPath>
            <clipPath id="eye-clip-right"><ellipse cx="368" cy="208" rx="22" ry="10.5" /></clipPath>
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

/* ---------------- HERO ---------------- */
const HERO_ROLES = [
  "Analista de Sistemas",
  "Professor de Robótica e IA",
  "Desenvolvedor RPA",
];

function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const heading = "Vinicius Passos";
  const [roleIndex, setRoleIndex] = useState(0);
  const currentRole = HERO_ROLES[roleIndex] ?? HERO_ROLES[0] ?? "Analista de Sistemas";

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
      transition: { duration: shouldReduceMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="inicio" className="relative flex min-h-[100svh] scroll-mt-24 flex-col overflow-x-clip border-t border-border">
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
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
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
              Desenvolvimento de sistemas personalizados que integram sites, gestão e análise financeira, automações e agentes de IA para otimizar processos, gerar insights e facilitar decisões.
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

        <FadeIn delay={0.3} y={24} className="relative z-10 mx-auto w-[min(78vw,440px)] lg:ml-auto lg:w-full lg:max-w-[540px]">
          <DataCharacter />
        </FadeIn>
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */
function About() {
  return (
    <section id="sobre" className="relative z-10 grid min-h-[80vh] scroll-mt-24 items-center gap-12 border-t border-border px-6 py-24 sm:px-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:px-14">
      <FadeIn y={40}>
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-ember">Perfil profissional</p>
          <h2 className="hero-heading font-black uppercase leading-[0.9] tracking-[-0.06em]" style={{ fontSize: "clamp(3.5rem, 8vw, 7.5rem)" }}>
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

/* ---------------- PROJECTS ---------------- */
/** Projeto com apresentação narrada: logo e resumo à esquerda, player à direita. */
type PortfolioProject = {
  cat: string;
  name: string;
  href?: string;
  video: string;
  poster: string;
  brand: string;
  summary: ReactNode;
};

const projects: PortfolioProject[] = [
  {
    cat: "Sistema para barbearia · Agente de IA",
    name: "Jal du Corte",
    video: "/projects/jaldu-corte.mp4",
    poster: "/projects/jaldu-corte-poster.jpg",
    brand: "/projects/jaldu-corte-brand.jpg",
    summary: (
      <>
        Sistema de gestão para barbearia com <strong>agenda sem conflito</strong>,{" "}
        <strong>agente de IA no WhatsApp</strong> que confirma e reagenda horários,{" "}
        <strong>controle financeiro</strong> e <strong>relatórios</strong> de horários de pico e serviços mais vendidos.
      </>
    ),
  },
  {
    cat: "Educação financeira",
    name: "Altmet Assets & Education",
    video: "/projects/altmet.mp4",
    poster: "/projects/altmet-poster.jpg",
    brand: "/projects/altmet-brand.jpg",
    href: "https://altmetassetsandeducation.lovable.app",
    summary: (
      <>
        Plataforma de <strong>educação financeira</strong> e introdução a <strong>investimentos digitais</strong> para
        todas as idades, com cursos, dicas gratuitas, <strong>plano financeiro personalizado</strong> e painel de leads.
      </>
    ),
  },
  {
    cat: "Intranet corporativa",
    name: "Eraldo Júnior Advocacia",
    video: "/projects/intranet-eraldo.mp4",
    poster: "/projects/intranet-eraldo-poster.jpg",
    brand: "/projects/intranet-eraldo-brand.jpg",
    summary: (
      <>
        Intranet de um escritório de advocacia que centraliza <strong>agenda e audiências</strong>, os{" "}
        <strong>códigos 2FA</strong> das contas do escritório e uma <strong>base de conhecimento</strong>, com uma
        visão personalizada para cada pessoa.
      </>
    ),
  },
  {
    cat: "E-commerce · Agente de IA",
    name: "HZ Imports",
    video: "/projects/hz-imports.mp4",
    poster: "/projects/hz-imports-poster.jpg",
    brand: "/projects/hz-imports-brand.jpg",
    summary: (
      <>
        Plataforma para uma loja multimarca de moda que une <strong>vendas online</strong>,{" "}
        <strong>atendimento com IA no WhatsApp</strong> e <strong>gestão financeira e de estoque</strong> num só lugar.
      </>
    ),
  },
];

const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Player da apresentação: começa parado numa capa e toca com som ao clicar. */
function ProjectVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Com SSR, os metadados podem carregar antes da hidratação e o evento se perde
  useEffect(() => {
    const v = videoRef.current;
    if (v && v.readyState >= 1 && Number.isFinite(v.duration)) setDuration(v.duration);
  }, []);

  const start = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    setStarted(true);
    v.play().catch(() => {});
  };
  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const toggleMute = () => {
    const v = videoRef.current;
    if (v) v.muted = !v.muted;
  };
  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else wrapRef.current?.requestFullscreen?.();
  };
  const seekTo = (ratio: number) => {
    const v = videoRef.current;
    if (v && duration) v.currentTime = Math.min(1, Math.max(0, ratio)) * duration;
  };

  return (
    <div ref={wrapRef} className="burn group/player relative order-first w-full self-start overflow-hidden rounded-xl bg-black lg:order-none">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        preload="metadata"
        playsInline
        aria-label={`Apresentação do projeto ${title}`}
        onClick={toggle}
        onPlay={(e) => {
          setPlaying(true);
          // Só uma apresentação toca por vez
          document.querySelectorAll("video").forEach((other) => other !== e.currentTarget && other.pause());
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        className="block aspect-video w-full bg-black object-contain"
      />

      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label={`Assistir à apresentação de ${title} com narração`}
          className="group/cover absolute inset-0 grid place-items-center bg-cover bg-center"
          style={{ backgroundImage: `linear-gradient(180deg, rgba(0,0,0,.25), rgba(0,0,0,.78)), url(${poster})` }}
        >
          <span className="flex flex-col items-center gap-3.5 px-4 text-center">
            <span className="relative grid size-16 place-items-center sm:size-20">
              <span className="absolute inset-0 rounded-full bg-primary/50 animate-ping motion-reduce:animate-none" />
              <span className="relative grid size-full place-items-center rounded-full bg-primary transition-transform group-hover/cover:scale-105">
                <Play className="ml-1 size-7 fill-white text-white" aria-hidden />
              </span>
            </span>
            <span className="font-semibold uppercase tracking-wider" style={{ fontSize: "clamp(0.95rem, 1.8vw, 1.3rem)" }}>
              Assista à apresentação
            </span>
            <span className="flex items-center gap-2.5 text-xs uppercase tracking-widest text-neutral-300">
              {duration > 0 && (
                <>
                  {formatTime(duration)}
                  <span className="size-1 rounded-full bg-neutral-500" />
                </>
              )}
              <Volume2 className="size-4" aria-hidden />
              Com narração
            </span>
          </span>
        </button>
      )}

      {started && (
        <div
          className={`absolute inset-x-0 bottom-0 flex flex-col gap-1.5 bg-gradient-to-t from-black/85 to-transparent px-3.5 pb-2.5 pt-8 transition-opacity duration-300 ${
            playing ? "opacity-0 group-hover/player:opacity-100 group-focus-within/player:opacity-100" : "opacity-100"
          }`}
        >
          <div
            role="slider"
            tabIndex={0}
            aria-label="Progresso da apresentação"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(time)}
            aria-valuetext={`${formatTime(time)} de ${formatTime(duration)}`}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              seekTo((e.clientX - r.left) / r.width);
            }}
            onKeyDown={(e) => {
              const v = videoRef.current;
              if (!v) return;
              if (e.key === "ArrowRight") v.currentTime += 5;
              if (e.key === "ArrowLeft") v.currentTime -= 5;
            }}
            className="group/bar flex h-4 cursor-pointer items-center"
          >
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/20 transition-[height] group-hover/bar:h-1.5">
              <div className="h-full bg-primary" style={{ width: `${duration ? (time / duration) * 100 : 0}%` }} />
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs tabular-nums">
            <button type="button" onClick={toggle} aria-label={playing ? "Pausar" : "Reproduzir"} className="grid size-9 place-items-center rounded-md hover:bg-white/10">
              {playing ? <Pause className="size-5 fill-white" aria-hidden /> : <Play className="size-5 fill-white" aria-hidden />}
            </button>
            <span>
              {formatTime(time)} / {formatTime(duration)}
            </span>
            <span className="flex-1" />
            <button type="button" onClick={toggleMute} aria-label={muted ? "Ativar som" : "Silenciar"} className="grid size-9 place-items-center rounded-md hover:bg-white/10">
              {muted ? <VolumeX className="size-5" aria-hidden /> : <Volume2 className="size-5" aria-hidden />}
            </button>
            <button type="button" onClick={toggleFullscreen} aria-label="Tela cheia" className="grid size-9 place-items-center rounded-md hover:bg-white/10">
              <Maximize className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ p, i, total }: { p: PortfolioProject; i: number; total: number }) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const target = 1 - (total - 1 - i) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, target]);
  return (
    <div ref={ref} className="h-auto min-h-[85svh] lg:h-[calc(85vh+13rem)]">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        style={{ scale: shouldReduceMotion ? 1 : scale, top: `calc(6rem + ${i * 28}px)` }}
        className="project-card rounded-2xl border border-border bg-background p-4 sm:p-6 md:p-8 lg:sticky"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 px-2">
          <div className="flex items-center gap-5">
            <span className="font-black leading-none text-white" style={{ fontSize: "clamp(2.5rem, 7vw, 100px)" }}>0{i + 1}</span>
            <div>
              <p className="text-sm uppercase tracking-widest text-muted-foreground">{p.cat}</p>
              <h3 className="font-medium uppercase" style={{ fontSize: "clamp(1.1rem, 2.4vw, 2.2rem)" }}>{p.name}</h3>
            </div>
          </div>
          <GhostButton label="Ver detalhes" href={p.href} />
        </div>
        <div className="grid gap-3 lg:grid-cols-[38fr_62fr]">
            <div className="flex flex-col justify-between gap-5 rounded-xl bg-card p-5 sm:p-7">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Sobre o projeto</p>
              <div className="burn rounded-lg">
                <img
                src={p.brand}
                alt={`Logo ${p.name}`}
                loading="lazy"
                width={900}
                height={360}
                className="aspect-[5/2] w-full rounded-lg border border-white/5 object-cover"
              />
              </div>
              <p className="leading-relaxed text-neutral-300 [&_strong]:font-semibold [&_strong]:text-white" style={{ fontSize: "clamp(1rem, 1.35vw, 1.2rem)" }}>
                {p.summary}
              </p>
            </div>
            <ProjectVideo src={p.video} poster={p.poster} title={p.name} />
        </div>
      </motion.div>
    </div>
  );
}

const showcaseTabs = [
  { id: "projects", label: "Projetos" },
  { id: "education", label: "Formação" },
  { id: "technology", label: "Tech Stack" },
] as const;

type ShowcaseTab = (typeof showcaseTabs)[number]["id"];

type CertificatePage = {
  src: string;
  alt: string;
  label: string;
};

const systemsDiplomaPages: CertificatePage[] = [
  {
    src: "/certificates/diploma-page-1.png",
    alt: "Diploma de Análise e Desenvolvimento de Sistemas, página 1",
    label: "Página 1",
  },
  {
    src: "/certificates/diploma-page-2.png",
    alt: "Diploma de Análise e Desenvolvimento de Sistemas, página 2",
    label: "Página 2",
  },
];

const fullStackCertificatePages: CertificatePage[] = [
  {
    src: "/certificates/full-stack-recommendation.jpeg",
    alt: "Carta de recomendação da Infinity School para Programação Full Stack",
    label: "Carta de recomendação",
  },
  {
    src: "/certificates/full-stack-certificate.jpeg",
    alt: "Certificado internacional de Programação Full Stack",
    label: "Certificado internacional",
  },
];

function CertificateViewerCard({
  id,
  category,
  title,
  dialogTitle,
  actionLabel,
  pages,
}: {
  id: string;
  category: string;
  title: string;
  dialogTitle: string;
  actionLabel: string;
  pages: CertificatePage[];
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activePage, setActivePage] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <>
      <article className="flex min-h-[320px] flex-col overflow-hidden rounded-2xl border border-border bg-card p-7 sm:p-9">
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-ember">
          {category}
        </p>
        <h3 className="min-h-[3.75em] text-xl font-bold uppercase leading-tight sm:text-2xl">
          {title}
        </h3>
        <button
          type="button"
          onClick={() => {
            setActivePage(0);
            setIsOpen(true);
          }}
          aria-label={actionLabel}
          className="group mt-6 flex h-40 shrink-0 flex-col items-center justify-center gap-3 rounded-xl border border-white/10 bg-black/70 text-white/75 transition-colors hover:border-ember/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-ember"
        >
          <FileText
            aria-hidden="true"
            className="h-10 w-10 text-ember transition-transform group-hover:scale-110"
            strokeWidth={1.5}
          />
          <span className="text-xs font-semibold uppercase tracking-wider">{actionLabel}</span>
        </button>
      </article>

      <dialog
        ref={dialogRef}
        aria-labelledby={`${id}-title`}
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setIsOpen(false);
        }}
        className="m-auto max-h-[96dvh] w-[min(96vw,1000px)] overflow-hidden rounded-2xl border border-border bg-[#111] p-0 text-white backdrop:bg-black/85"
      >
        <div className="flex min-h-14 items-center justify-between gap-4 border-b border-white/10 px-4 sm:px-6">
          <h3
            id={`${id}-title`}
            className="text-sm font-semibold uppercase tracking-wide sm:text-base"
          >
            {dialogTitle}
          </h3>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={`Fechar ${dialogTitle}`}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-ember hover:text-white"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="flex h-[min(70dvh,760px)] items-center justify-center bg-[#080808] px-4 py-3">
          <img
            src={pages[activePage].src}
            alt={pages[activePage].alt}
            className="max-h-full max-w-full object-contain"
          />
        </div>
        <div className="flex min-h-14 items-center justify-center gap-5 border-t border-white/10 px-4">
          {activePage > 0 && (
            <button
              type="button"
              onClick={() => setActivePage((page) => page - 1)}
              aria-label={`Ver item anterior de ${dialogTitle}`}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-ember hover:text-ember"
            >
              <ArrowLeft aria-hidden="true" className="h-5 w-5" />
            </button>
          )}
          <p aria-live="polite" className="text-xs text-white/60">
            {pages[activePage].label} — {activePage + 1} de {pages.length}
          </p>
          {activePage < pages.length - 1 && (
            <button
              type="button"
              onClick={() => setActivePage((page) => page + 1)}
              aria-label={`Ver próximo item de ${dialogTitle}`}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-ember hover:text-ember"
            >
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}

function SystemsDiplomaCard() {
  return (
    <CertificateViewerCard
      id="systems-diploma"
      category="Formação"
      title="Análise e Desenvolvimento de Sistemas"
      dialogTitle="Diploma — Análise e Desenvolvimento de Sistemas"
      actionLabel="Visualizar diploma"
      pages={systemsDiplomaPages}
    />
  );
}

function FullStackCertificatesCard() {
  return (
    <CertificateViewerCard
      id="full-stack-certificates"
      category="Desenvolvimento"
      title="Programação Full Stack"
      dialogTitle="Certificados — Programação Full Stack"
      actionLabel="Visualizar certificados"
      pages={fullStackCertificatePages}
    />
  );
}

type TechnologyGroupId = "data" | "fullstack" | "tools";

const technologyGroups: {
  id: TechnologyGroupId;
  label: string;
  title: string;
  description: string;
}[] = [
  {
    id: "data",
    label: "",
    title: "Análise de Dados",
    description: "Ferramentas para explorar dados, criar visualizações e comunicar resultados.",
  },
  {
    id: "fullstack",
    label: "",
    title: "Desenvolvimento Full-Stack",
    description: "Tecnologias para criar interfaces, aplicações web e experiências interativas.",
  },
  {
    id: "tools",
    label: "",
    title: "IA, Cloud & Ferramentas",
    description: "Serviços e ferramentas que apoiam aplicações, integrações e fluxos de trabalho.",
  },
];

const technologies: {
  name: string;
  icon: LucideIcon;
  color: string;
  group: TechnologyGroupId;
  logo?: string;
  devicon?: string;
}[] = [
  { name: "Python", icon: Code2, color: "#3776ab", group: "data" },
  { name: "Pandas", icon: Code2, color: "#150458", group: "data", logo: "pandas", devicon: "pandas" },
  { name: "SQL", icon: Database, color: "#e38c35", group: "data" },
  { name: "Power BI", icon: Gauge, color: "#f2c811", group: "data" },
  { name: "Python", icon: Code2, color: "#3776ab", group: "fullstack" },
  { name: "TypeScript", icon: Code2, color: "#3178c6", group: "fullstack", logo: "typescript", devicon: "typescript" },
  { name: "JavaScript", icon: Code2, color: "#f7df1e", group: "fullstack", logo: "javascript", devicon: "javascript" },
  { name: "React", icon: Code2, color: "#61dafb", group: "fullstack", logo: "react", devicon: "react" },
  { name: "Next.js", icon: Code2, color: "#ffffff", group: "fullstack", logo: "nextdotjs" },
  { name: "Node.js", icon: Code2, color: "#5fa04e", group: "fullstack", logo: "nodedotjs", devicon: "nodejs" },
  { name: "Tailwind", icon: Code2, color: "#06b6d4", group: "fullstack", logo: "tailwindcss", devicon: "tailwindcss" },
  { name: "HTML", icon: Code2, color: "#e34f26", group: "fullstack", logo: "html5", devicon: "html5" },
  { name: "CSS", icon: Code2, color: "#1572b6", group: "fullstack", logo: "css3", devicon: "css3" },
  { name: "LLM APIs", icon: BrainCircuit, color: "#9b6bdb", group: "tools" },
  { name: "PostgreSQL", icon: Database, color: "#4169e1", group: "tools", logo: "postgresql", devicon: "postgresql" },
  { name: "Supabase", icon: Database, color: "#3fcf8e", group: "tools", logo: "supabase", devicon: "supabase" },
  { name: "Docker", icon: Database, color: "#2496ed", group: "tools", logo: "docker", devicon: "docker" },
  { name: "AWS", icon: Database, color: "#ff9900", group: "tools", logo: "amazonaws", devicon: "amazonwebservices" },
  { name: "Render", icon: Database, color: "#46e3b7", group: "tools", logo: "render" },
  { name: "Git", icon: Code2, color: "#f05032", group: "tools", logo: "git", devicon: "git" },
  { name: "GitHub", icon: Code2, color: "#ffffff", group: "tools", logo: "github" },
  { name: "Postman", icon: PlugZap, color: "#ff6c37", group: "tools", logo: "postman", devicon: "postman" },
  { name: "n8n", icon: Workflow, color: "#ea4b71", group: "tools", logo: "n8n", devicon: "n8n" },
  { name: "Arduino", icon: Code2, color: "#00979d", group: "tools", logo: "arduino", devicon: "arduino" },
];

/** Marca o elemento como "visível" na primeira vez que entra na tela (mesma lógica do site de referência). */
function useRevealOnView() {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    setArmed(true);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, state: `${armed ? " is-armed" : ""}${visible ? " is-visible" : ""}` };
}

/** Revela o conteúdo com uma linha de varredura descendo, em sequência (efeito "scan"). */
function ScanReveal({ index, children, className = "h-full" }: { index: number; children: ReactNode; className?: string }) {
  const { ref, state } = useRevealOnView();

  return (
    <div ref={ref} className={`scan-reveal ${className}${state}`} style={{ ["--i" as string]: index }}>
      {children}
    </div>
  );
}

/** Título que "abre" de baixo para cima com um recorte (efeito "wipe"). */
function WipeReveal({ children }: { children: ReactNode }) {
  const { ref, state } = useRevealOnView();

  return (
    <div ref={ref} className={`wipe-reveal${state}`}>
      {children}
    </div>
  );
}

function StackLogo({ name, icon: Icon, color, logo, devicon }: (typeof technologies)[number]) {
  const [logoFailed, setLogoFailed] = useState(false);

  if (name === "Power BI") {
    return (
      <svg aria-hidden="true" viewBox="0 0 40 40" className="h-5 w-5">
        <path d="M20 5a2 2 0 0 1 2 2v26a2 2 0 0 1-4 0V7a2 2 0 0 1 2-2Z" fill={color} />
        <path d="M29 12a2 2 0 0 1 2 2v19a2 2 0 0 1-4 0V14a2 2 0 0 1 2-2ZM11 19a2 2 0 0 1 2 2v12a2 2 0 0 1-4 0V21a2 2 0 0 1 2-2ZM36 22a2 2 0 0 1 2 2v9a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2Z" fill={color} opacity=".7" />
      </svg>
    );
  }

  if (name === "Python") {
    return (
      <svg aria-hidden="true" viewBox="0 0 40 40" className="h-5 w-5">
        <path d="M19.6 4c-8.5 0-8 3.7-8 3.7v5h8.2v1.6H8.4S4 13.8 4 21.3c0 7.4 3.8 7.2 3.8 7.2h4.5v-5.2s-.2-4.3 4.2-4.3h7.2s4 .1 4-3.9V8.6S28.3 4 19.6 4Zm-4.5 3.1a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Z" fill="#3776ab" />
        <path d="M20.4 36c8.5 0 8-3.7 8-3.7v-5h-8.2v-1.6h11.4s4.4.5 4.4-7c0-7.4-3.8-7.2-3.8-7.2h-4.5v5.2s.2 4.3-4.2 4.3h-7.2s-4-.1-4 3.9v6.5s-.6 4.6 8.1 4.6Zm4.5-3.1a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8Z" fill="#ffd343" />
      </svg>
    );
  }

  if (devicon && !logoFailed) {
    return (
      <img
        aria-hidden="true"
        src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${devicon}/${devicon}-original.svg`}
        alt=""
        className="h-5 w-5 object-contain"
        loading="lazy"
        onError={() => setLogoFailed(true)}
      />
    );
  }

  if (logo && !logoFailed) {
    return (
      <img
        aria-hidden="true"
        src={`https://cdn.simpleicons.org/${logo}/${color.replace("#", "")}`}
        alt=""
        className="h-5 w-5 object-contain"
        loading="lazy"
        onError={() => setLogoFailed(true)}
      />
    );
  }

  return (
    <Icon
      aria-hidden="true"
      className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-110"
      strokeWidth={1.7}
      style={{ color }}
    />
  );
}

function Projects() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("projects");

  return (
    <section id="projetos" className="relative z-10 scroll-mt-24 border-t border-border px-6 pb-20 pt-24 sm:px-10 md:px-14 md:pt-32">
      <div className="mx-auto max-w-7xl">
        <>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-ember">Portfólio em destaque</p>
          <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
            <WipeReveal>
            <h2 className="hero-heading font-black uppercase leading-[0.9] tracking-[-0.06em]" style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)" }}>
              Projetos
            </h2>
            </WipeReveal>
            <ScanReveal index={1} className="max-w-md">
            <p className="text-sm leading-relaxed text-white/60 sm:text-base">
              Projetos, formação e conhecimentos técnicos aplicados a dados, sistemas e automação.
            </p>
            </ScanReveal>
          </div>
        </>

        <div className="mb-10 flex flex-wrap gap-2 border-b border-border pb-4" role="group" aria-label="Categorias do portfólio">
          {showcaseTabs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={activeTab === id}
              onClick={() => setActiveTab(id)}
              className={`rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                activeTab === id
                  ? "border-ember bg-ember text-white"
                  : "border-border text-white/55 hover:border-white/35 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {activeTab === "projects" && (
          <div className="mx-auto max-w-6xl">
            {projects.map((p, i) => <ProjectCard key={p.name} p={p} i={i} total={projects.length} />)}
          </div>
        )}

        {activeTab === "education" && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <SystemsDiplomaCard />
            <FullStackCertificatesCard />
            <article className="rounded-2xl border border-border bg-card p-7 sm:p-9">
              <p className="mb-8 text-xs font-medium uppercase tracking-[0.18em] text-ember">Pós-graduação</p>
              <h3 className="text-2xl font-bold uppercase leading-tight sm:text-3xl">Ciência de Dados e Inteligência Artificial</h3>
            </article>
          </div>
        )}

        {activeTab === "technology" && (
          <div className="stack-showcase grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {technologyGroups.map(({ id, label, title, description }, index) => (
              <ScanReveal key={id} index={index}>
                <article className="stack-group-card h-full rounded-2xl border border-transparent bg-black p-5 transition-colors duration-300 sm:p-6 md:p-7">
                  <p className="mb-3 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ember">
                    {label}
                  </p>
                  <h3 className="mb-3 text-xl font-black uppercase leading-tight tracking-[-0.04em] text-white sm:text-2xl">
                    {title}
                  </h3>
                  <p className="mb-6 min-h-12 text-sm leading-relaxed text-white/60">
                    {description}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {technologies
                      .filter((technology) => technology.group === id)
                      .map(({ name, icon: Icon, color, logo, devicon }) => (
                        <li
                          key={name}
                          className="group inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white/85 transition-[transform,border-color,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-ember/70 hover:bg-white/[0.06] hover:shadow-[0_10px_20px_-14px_rgba(179,19,62,0.7)]"
                        >
                          <span className="transition-transform duration-300 group-hover:scale-110" style={{ color }}>
                            <StackLogo name={name} icon={Icon} color={color} logo={logo} devicon={devicon} />
                          </span>
                          {name}
                        </li>
                      ))}
                  </ul>
                </article>
              </ScanReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ClosingCTA() {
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

function ScrollContours() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reduceMotion = Boolean(shouldReduceMotion);
    const clusters = [
      { x: -0.07, y: 0.16, rx: 0.39, ry: 0.32, seed: 0.4, rate: 0.71 },
      { x: 0.88, y: 0.12, rx: 0.34, ry: 0.36, seed: 2.1, rate: 0.93 },
      { x: 0.18, y: 0.86, rx: 0.43, ry: 0.3, seed: 4.3, rate: 0.58 },
      { x: 1.04, y: 0.79, rx: 0.37, ry: 0.4, seed: 5.8, rate: 0.82 },
    ];
    let width = 0;
    let height = 0;
    let targetScroll = window.scrollY;
    let currentScroll = targetScroll;
    let scrollVelocity = 0;
    let lastFrameTime = 0;
    let frameId: number | null = null;

    const resizeCanvas = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw(currentScroll, scrollVelocity);
    };

    const draw = (scrollPosition: number, velocity: number) => {
      context.clearRect(0, 0, width, height);
      const scrollPhase = scrollPosition / Math.max(height * 0.62, 1);

      clusters.forEach(({ x, y, rx, ry, seed, rate }) => {
        const phase = scrollPhase * rate + seed + velocity * 0.8;
        const centerX = width * (x + Math.sin(phase * 0.19 + seed) * 0.018);
        const centerY = height * (y + Math.cos(phase * 0.16 + seed) * 0.022);
        const scaleShift = 1 + Math.sin(phase * 0.23 + seed * 1.7) * 0.045;

        for (let ring = 0; ring < 6; ring += 1) {
          const radiusScale = (0.3 + ring * 0.135) * scaleShift;
          const points = 144;
          context.beginPath();

          for (let point = 0; point <= points; point += 1) {
            const angle = (point / points) * Math.PI * 2;
            const angleWarp = angle + Math.sin(angle * 2 + phase * 0.31 + seed) * 0.065;
            const organicEdge =
              1 +
              Math.sin(angle * 3 + phase * 0.37 + seed) * 0.07 +
              Math.cos(angle * 5 - phase * 0.29 + seed * 1.4) * 0.035 +
              Math.sin(angle * 2 + phase * 0.53 + seed * 2.2) * 0.022;
            const xOffset =
              Math.cos(angleWarp) * width * rx * radiusScale * organicEdge +
              Math.sin(angle * 3 + phase * 0.24 + seed) * width * rx * 0.025;
            const yOffset =
              Math.sin(angleWarp) * height * ry * radiusScale * organicEdge +
              Math.cos(angle * 4 - phase * 0.2 + seed) * height * ry * 0.022;
            const px = centerX + xOffset;
            const py = centerY + yOffset;

            if (point === 0) context.moveTo(px, py);
            else context.lineTo(px, py);
          }

          context.closePath();
          context.strokeStyle = `rgba(179, 19, 62, ${0.18 - ring * 0.014})`;
          context.lineWidth = 0.9;
          context.stroke();
        }
      });
    };

    const animate = (time: number) => {
      frameId = null;
      const elapsed = lastFrameTime ? time - lastFrameTime : 16;
      lastFrameTime = time;
      const easing = reduceMotion ? 1 : 1 - Math.exp(-elapsed / 115);
      currentScroll += (targetScroll - currentScroll) * easing;
      scrollVelocity *= reduceMotion ? 0 : Math.exp(-elapsed / 190);
      draw(currentScroll, scrollVelocity);

      if (Math.abs(targetScroll - currentScroll) > 0.1 || Math.abs(scrollVelocity) > 0.01) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const scheduleFrame = () => {
      if (frameId === null) frameId = window.requestAnimationFrame(animate);
    };

    const handleScroll = () => {
      const nextScroll = window.scrollY;
      const delta = nextScroll - targetScroll;
      targetScroll = nextScroll;
      if (reduceMotion) {
        currentScroll = targetScroll;
        draw(currentScroll, 0);
        return;
      }
      scrollVelocity = Math.max(-1, Math.min(1, scrollVelocity + delta / 100));
      scheduleFrame();
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("scroll", handleScroll);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [shouldReduceMotion]);

  return <canvas ref={canvasRef} aria-hidden="true" className="scroll-contours" />;
}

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
