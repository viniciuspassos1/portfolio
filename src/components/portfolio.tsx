import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Maximize,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ScanReveal, WipeReveal } from "@/components/effects";
import {
  CERTIFICATES,
  LINKEDIN,
  projects,
  showcaseTabs,
  technologies,
  technologyGroups,
  type CertificatePage,
  type PortfolioProject,
  type ShowcaseTab,
  type Technology,
} from "@/content";

function GhostButton({ label, href }: { label: string; href?: string | undefined }) {
  return (
    <a
      href={href ?? LINKEDIN}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-2.5 text-sm font-medium uppercase tracking-widest text-foreground transition-colors hover:border-ember hover:text-ember sm:px-8 sm:py-3"
    >
      {label} <ArrowUpRight className="h-4 w-4" />
    </a>
  );
}

const formatTime = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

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
    <div
      ref={wrapRef}
      className="burn group/player relative order-first w-full self-start overflow-hidden rounded-xl bg-black lg:order-none"
    >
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
          document
            .querySelectorAll("video")
            .forEach((other) => other !== e.currentTarget && other.pause());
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
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(0,0,0,.25), rgba(0,0,0,.78)), url(${poster})`,
          }}
        >
          <span className="flex flex-col items-center gap-3.5 px-4 text-center">
            <span className="relative grid size-16 place-items-center sm:size-20">
              <span className="absolute inset-0 rounded-full bg-primary/50 animate-ping motion-reduce:animate-none" />
              <span className="relative grid size-full place-items-center rounded-full bg-primary transition-transform group-hover/cover:scale-105">
                <Play className="ml-1 size-7 fill-white text-white" aria-hidden />
              </span>
            </span>
            <span
              className="font-semibold uppercase tracking-wider"
              style={{ fontSize: "clamp(0.95rem, 1.8vw, 1.3rem)" }}
            >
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
            playing
              ? "opacity-0 group-hover/player:opacity-100 group-focus-within/player:opacity-100"
              : "opacity-100"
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
              <div
                className="h-full bg-primary"
                style={{ width: `${duration ? (time / duration) * 100 : 0}%` }}
              />
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs tabular-nums">
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pausar" : "Reproduzir"}
              className="grid size-9 place-items-center rounded-md hover:bg-white/10"
            >
              {playing ? (
                <Pause className="size-5 fill-white" aria-hidden />
              ) : (
                <Play className="size-5 fill-white" aria-hidden />
              )}
            </button>
            <span>
              {formatTime(time)} / {formatTime(duration)}
            </span>
            <span className="flex-1" />
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Ativar som" : "Silenciar"}
              className="grid size-9 place-items-center rounded-md hover:bg-white/10"
            >
              {muted ? (
                <VolumeX className="size-5" aria-hidden />
              ) : (
                <Volume2 className="size-5" aria-hidden />
              )}
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Tela cheia"
              className="grid size-9 place-items-center rounded-md hover:bg-white/10"
            >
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
            <span
              className="font-black leading-none text-white"
              style={{ fontSize: "clamp(2.5rem, 7vw, 100px)" }}
            >
              0{i + 1}
            </span>
            <div>
              <p className="text-sm uppercase tracking-widest text-muted-foreground">{p.cat}</p>
              <h3
                className="font-medium uppercase"
                style={{ fontSize: "clamp(1.1rem, 2.4vw, 2.2rem)" }}
              >
                {p.name}
              </h3>
            </div>
          </div>
          <GhostButton label="Ver detalhes" href={p.href} />
        </div>
        <div className="grid gap-3 lg:grid-cols-[38fr_62fr]">
          <div className="flex flex-col justify-between gap-5 rounded-xl bg-card p-5 sm:p-7">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Sobre o projeto
            </p>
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
            <p
              className="leading-relaxed text-neutral-300 [&_strong]:font-semibold [&_strong]:text-white"
              style={{ fontSize: "clamp(1rem, 1.35vw, 1.2rem)" }}
            >
              {p.summary}
            </p>
          </div>
          <ProjectVideo src={p.video} poster={p.poster} title={p.name} />
        </div>
      </motion.div>
    </div>
  );
}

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

  const page = pages[activePage];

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
          <img src={page?.src} alt={page?.alt} className="max-h-full max-w-full object-contain" />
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
            {page?.label} — {activePage + 1} de {pages.length}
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

function StackLogo({ name, icon: Icon, color, logo, devicon }: Omit<Technology, "group">) {
  const [logoFailed, setLogoFailed] = useState(false);

  if (name === "Power BI") {
    return (
      <svg aria-hidden="true" viewBox="0 0 40 40" className="h-5 w-5">
        <path d="M20 5a2 2 0 0 1 2 2v26a2 2 0 0 1-4 0V7a2 2 0 0 1 2-2Z" fill={color} />
        <path
          d="M29 12a2 2 0 0 1 2 2v19a2 2 0 0 1-4 0V14a2 2 0 0 1 2-2ZM11 19a2 2 0 0 1 2 2v12a2 2 0 0 1-4 0V21a2 2 0 0 1 2-2ZM36 22a2 2 0 0 1 2 2v9a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2Z"
          fill={color}
          opacity=".7"
        />
      </svg>
    );
  }

  if (name === "Python") {
    return (
      <svg aria-hidden="true" viewBox="0 0 40 40" className="h-5 w-5">
        <path
          d="M19.6 4c-8.5 0-8 3.7-8 3.7v5h8.2v1.6H8.4S4 13.8 4 21.3c0 7.4 3.8 7.2 3.8 7.2h4.5v-5.2s-.2-4.3 4.2-4.3h7.2s4 .1 4-3.9V8.6S28.3 4 19.6 4Zm-4.5 3.1a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Z"
          fill="#3776ab"
        />
        <path
          d="M20.4 36c8.5 0 8-3.7 8-3.7v-5h-8.2v-1.6h11.4s4.4.5 4.4-7c0-7.4-3.8-7.2-3.8-7.2h-4.5v5.2s.2 4.3-4.2 4.3h-7.2s-4-.1-4 3.9v6.5s-.6 4.6 8.1 4.6Zm4.5-3.1a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8Z"
          fill="#ffd343"
        />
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

export function Projects() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("projects");

  return (
    <section
      id="projetos"
      className="relative z-10 scroll-mt-24 border-t border-border px-6 pb-20 pt-24 sm:px-10 md:px-14 md:pt-32"
    >
      <div className="mx-auto max-w-7xl">
        <>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-ember">
            Portfólio em destaque
          </p>
          <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
            <WipeReveal>
              <h2
                className="hero-heading font-black uppercase leading-[0.9] tracking-[-0.06em]"
                style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)" }}
              >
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

        <div
          className="mb-10 flex flex-wrap gap-2 border-b border-border pb-4"
          role="group"
          aria-label="Categorias do portfólio"
        >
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
            {projects.map((p, i) => (
              <ProjectCard key={p.name} p={p} i={i} total={projects.length} />
            ))}
          </div>
        )}

        {activeTab === "education" && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATES.map((certificate) => (
              <CertificateViewerCard key={certificate.id} {...certificate} />
            ))}
            <article className="rounded-2xl border border-border bg-card p-7 sm:p-9">
              <p className="mb-8 text-xs font-medium uppercase tracking-[0.18em] text-ember">
                Pós-graduação
              </p>
              <h3 className="text-2xl font-bold uppercase leading-tight sm:text-3xl">
                Ciência de Dados e Inteligência Artificial
              </h3>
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
                          <span
                            className="transition-transform duration-300 group-hover:scale-110"
                            style={{ color }}
                          >
                            <StackLogo
                              name={name}
                              icon={Icon}
                              color={color}
                              logo={logo}
                              devicon={devicon}
                            />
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
