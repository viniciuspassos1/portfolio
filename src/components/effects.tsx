import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, margin: "0px 0px -40px 0px", amount: 0.15 }}
      transition={{
        delay: shouldReduceMotion ? 0 : delay,
        duration: shouldReduceMotion ? 0 : duration,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function Char({
  c,
  progress,
  range,
}: {
  c: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative">
      <span className="invisible">{c}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {c}
      </motion.span>
    </span>
  );
}

export function AnimatedText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.2"] });
  const shouldReduceMotion = useReducedMotion();
  const chars = text.split("");

  if (shouldReduceMotion) {
    return (
      <p ref={ref} className={className}>
        {text}
      </p>
    );
  }

  return (
    <p ref={ref} className={className}>
      {chars.map((c, i) => (
        <Char
          key={i}
          c={c}
          progress={scrollYProgress}
          range={[i / chars.length, (i + 1) / chars.length]}
        />
      ))}
    </p>
  );
}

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
export function ScanReveal({
  index,
  children,
  className = "h-full",
}: {
  index: number;
  children: ReactNode;
  className?: string;
}) {
  const { ref, state } = useRevealOnView();

  return (
    <div
      ref={ref}
      className={`scan-reveal ${className}${state}`}
      style={{ ["--i" as string]: index }}
    >
      {children}
    </div>
  );
}

/** Título que "abre" de baixo para cima com um recorte (efeito "wipe"). */
export function WipeReveal({ children }: { children: ReactNode }) {
  const { ref, state } = useRevealOnView();

  return (
    <div ref={ref} className={`wipe-reveal${state}`}>
      {children}
    </div>
  );
}

export function ScrollContours() {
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
