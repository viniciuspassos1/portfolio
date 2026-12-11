// Textos, links e listas do portfólio. Para atualizar o conteúdo, edite só este arquivo.
import type { ReactNode } from "react";
import {
  BrainCircuit,
  Code2,
  Database,
  Gauge,
  PlugZap,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const LINKEDIN =
  "https://www.linkedin.com/in/andr%C3%A9-vin%C3%ADcius-de-oliveira-passos-7117b71b6/";

export const WHATSAPP = `https://wa.me/5571988783142?text=${encodeURIComponent("Olá, Vinícius! Vi seu portfólio e gostaria de conversar.")}`;

export const NAV_LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Portfólio" },
  { href: "#contato", label: "Contato" },
];

export const HERO_ROLES = [
  "Engenheiro de Dados",
  "Professor de Robótica e IA",
  "Desenvolvedor RPA",
];

/** Projeto com apresentação narrada: logo e resumo à esquerda, player à direita. */
export type PortfolioProject = {
  cat: string;
  name: string;
  href?: string;
  video: string;
  poster: string;
  brand: string;
  summary: ReactNode;
};

export const projects: PortfolioProject[] = [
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
        <strong>controle financeiro</strong> e <strong>relatórios</strong> de horários de pico e
        serviços mais vendidos.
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
        Plataforma de <strong>educação financeira</strong> e introdução a{" "}
        <strong>investimentos digitais</strong> para todas as idades, com cursos, dicas gratuitas,{" "}
        <strong>plano financeiro personalizado</strong> e painel de leads.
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
        Intranet de um escritório de advocacia que centraliza <strong>agenda e audiências</strong>,
        os <strong>códigos 2FA</strong> das contas do escritório e uma{" "}
        <strong>base de conhecimento</strong>, com uma visão personalizada para cada pessoa.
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
        <strong>atendimento com IA no WhatsApp</strong> e{" "}
        <strong>gestão financeira e de estoque</strong> num só lugar.
      </>
    ),
  },
];

export const showcaseTabs = [
  { id: "projects", label: "Projetos" },
  { id: "education", label: "Formação" },
  { id: "technology", label: "Tech Stack" },
] as const;

export type ShowcaseTab = (typeof showcaseTabs)[number]["id"];

export type CertificatePage = {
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

export const CERTIFICATES = [
  {
    id: "systems-diploma",
    category: "Formação",
    title: "Análise e Desenvolvimento de Sistemas",
    dialogTitle: "Diploma — Análise e Desenvolvimento de Sistemas",
    actionLabel: "Visualizar diploma",
    pages: systemsDiplomaPages,
  },
  {
    id: "full-stack-certificates",
    category: "Desenvolvimento",
    title: "Programação Full Stack",
    dialogTitle: "Certificados — Programação Full Stack",
    actionLabel: "Visualizar certificados",
    pages: fullStackCertificatePages,
  },
];

export type TechnologyGroupId = "data" | "fullstack" | "tools";

export const technologyGroups: {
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

export type Technology = {
  name: string;
  icon: LucideIcon;
  color: string;
  group: TechnologyGroupId;
  logo?: string | undefined;
  devicon?: string | undefined;
};

export const technologies: Technology[] = [
  { name: "Python", icon: Code2, color: "#3776ab", group: "data" },
  {
    name: "Pandas",
    icon: Code2,
    color: "#150458",
    group: "data",
    logo: "pandas",
    devicon: "pandas",
  },
  { name: "SQL", icon: Database, color: "#e38c35", group: "data" },
  { name: "Power BI", icon: Gauge, color: "#f2c811", group: "data" },
  { name: "Python", icon: Code2, color: "#3776ab", group: "fullstack" },
  {
    name: "TypeScript",
    icon: Code2,
    color: "#3178c6",
    group: "fullstack",
    logo: "typescript",
    devicon: "typescript",
  },
  {
    name: "JavaScript",
    icon: Code2,
    color: "#f7df1e",
    group: "fullstack",
    logo: "javascript",
    devicon: "javascript",
  },
  {
    name: "React",
    icon: Code2,
    color: "#61dafb",
    group: "fullstack",
    logo: "react",
    devicon: "react",
  },
  { name: "Next.js", icon: Code2, color: "#ffffff", group: "fullstack", logo: "nextdotjs" },
  {
    name: "Node.js",
    icon: Code2,
    color: "#5fa04e",
    group: "fullstack",
    logo: "nodedotjs",
    devicon: "nodejs",
  },
  {
    name: "Tailwind",
    icon: Code2,
    color: "#06b6d4",
    group: "fullstack",
    logo: "tailwindcss",
    devicon: "tailwindcss",
  },
  {
    name: "HTML",
    icon: Code2,
    color: "#e34f26",
    group: "fullstack",
    logo: "html5",
    devicon: "html5",
  },
  { name: "CSS", icon: Code2, color: "#1572b6", group: "fullstack", logo: "css3", devicon: "css3" },
  { name: "LLM APIs", icon: BrainCircuit, color: "#9b6bdb", group: "tools" },
  {
    name: "PostgreSQL",
    icon: Database,
    color: "#4169e1",
    group: "tools",
    logo: "postgresql",
    devicon: "postgresql",
  },
  {
    name: "Supabase",
    icon: Database,
    color: "#3fcf8e",
    group: "tools",
    logo: "supabase",
    devicon: "supabase",
  },
  {
    name: "Docker",
    icon: Database,
    color: "#2496ed",
    group: "tools",
    logo: "docker",
    devicon: "docker",
  },
  {
    name: "AWS",
    icon: Database,
    color: "#ff9900",
    group: "tools",
    logo: "amazonaws",
    devicon: "amazonwebservices",
  },
  { name: "Render", icon: Database, color: "#46e3b7", group: "tools", logo: "render" },
  { name: "Git", icon: Code2, color: "#f05032", group: "tools", logo: "git", devicon: "git" },
  { name: "GitHub", icon: Code2, color: "#ffffff", group: "tools", logo: "github" },
  {
    name: "Postman",
    icon: PlugZap,
    color: "#ff6c37",
    group: "tools",
    logo: "postman",
    devicon: "postman",
  },
  { name: "n8n", icon: Workflow, color: "#ea4b71", group: "tools", logo: "n8n", devicon: "n8n" },
  {
    name: "Arduino",
    icon: Code2,
    color: "#00979d",
    group: "tools",
    logo: "arduino",
    devicon: "arduino",
  },
];
