
import { Code2 } from "lucide-react";
import type { IconType } from "react-icons";

import {
  SiC,
  SiClojure,
  SiCplusplus,
  SiCrystal,
  SiCss,
  SiDart,
  SiDocker,
  SiElixir,
  SiErlang,
  SiFsharp,
  SiGnubash,
  SiGo,
  SiGraphql,
  SiHaskell,
  SiHtml5,
  SiJavascript,
  SiJson,
  SiJupyter,
  SiKotlin,
  SiLua,
  SiMarkdown,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

type LanguageConfig = {
  Icon: IconType;
  bg: string;
  iconClass: string;
};

type LanguageIconProps = {
  name: string;
  className?: string;
};

const LANGUAGE_MAP: Record<string, LanguageConfig> = {
  c: {
    Icon: SiC,
    bg: "bg-[#555555]",
    iconClass: "text-white",
  },
  clojure: {
    Icon: SiClojure,
    bg: "bg-[#5881D8]",
    iconClass: "text-white",
  },
  cpp: {
    Icon: SiCplusplus,
    bg: "bg-[#00599C]",
    iconClass: "text-white",
  },
  crystal: {
    Icon: SiCrystal,
    bg: "bg-[#000000]",
    iconClass: "text-white",
  },
  css: {
    Icon: SiCss,
    bg: "bg-[#1572B6]",
    iconClass: "text-white",
  },
  dart: {
    Icon: SiDart,
    bg: "bg-[#0175C2]",
    iconClass: "text-white",
  },
  docker: {
    Icon: SiDocker,
    bg: "bg-[#2496ED]",
    iconClass: "text-white",
  },
  elixir: {
    Icon: SiElixir,
    bg: "bg-[#6E4A7E]",
    iconClass: "text-white",
  },
  erlang: {
    Icon: SiErlang,
    bg: "bg-[#A90533]",
    iconClass: "text-white",
  },
  fsharp: {
    Icon: SiFsharp,
    bg: "bg-[#378BBA]",
    iconClass: "text-white",
  },
  bash: {
    Icon: SiGnubash,
    bg: "bg-[#4EAA25]",
    iconClass: "text-white",
  },
  go: {
    Icon: SiGo,
    bg: "bg-[#00ADD8]",
    iconClass: "text-white",
  },
  graphql: {
    Icon: SiGraphql,
    bg: "bg-[#E10098]",
    iconClass: "text-white",
  },
  haskell: {
    Icon: SiHaskell,
    bg: "bg-[#5D4F85]",
    iconClass: "text-white",
  },
  html: {
    Icon: SiHtml5,
    bg: "bg-[#E34F26]",
    iconClass: "text-white",
  },
  javascript: {
    Icon: SiJavascript,
    bg: "bg-[#F7DF1E]",
    iconClass: "text-[#323330]",
  },
  json: {
    Icon: SiJson,
    bg: "bg-[#292929]",
    iconClass: "text-white",
  },
  jupyter: {
    Icon: SiJupyter,
    bg: "bg-[#F37626]",
    iconClass: "text-white",
  },
  kotlin: {
    Icon: SiKotlin,
    bg: "bg-[#7F52FF]",
    iconClass: "text-white",
  },
  lua: {
    Icon: SiLua,
    bg: "bg-[#000080]",
    iconClass: "text-white",
  },
  markdown: {
    Icon: SiMarkdown,
    bg: "bg-[#083FA1]",
    iconClass: "text-white",
  },
  mysql: {
    Icon: SiMysql,
    bg: "bg-[#4479A1]",
    iconClass: "text-white",
  },
  nextjs: {
    Icon: SiNextdotjs,
    bg: "bg-[#000000]",
    iconClass: "text-white",
  },
  nodejs: {
    Icon: SiNodedotjs,
    bg: "bg-[#5FA04E]",
    iconClass: "text-white",
  },
  postgresql: {
    Icon: SiPostgresql,
    bg: "bg-[#4169E1]",
    iconClass: "text-white",
  },
  python: {
    Icon: SiPython,
    bg: "bg-[#3776AB]",
    iconClass: "text-white",
  },
  react: {
    Icon: SiReact,
    bg: "bg-[#087EA4]",
    iconClass: "text-white",
  },
  springboot: {
    Icon: SiSpringboot,
    bg: "bg-[#6DB33F]",
    iconClass: "text-white",
  },
  tailwind: {
    Icon: SiTailwindcss,
    bg: "bg-[#06B6D4]",
    iconClass: "text-white",
  },
  typescript: {
    Icon: SiTypescript,
    bg: "bg-[#3178C6]",
    iconClass: "text-white",
  },
};

export function LanguageIcon({
  name,
  className,
}: LanguageIconProps) {
  const config = LANGUAGE_MAP[name.toLowerCase()];

  if (!config) {
    return <Code2 className={className} />;
  }

  const { Icon } = config;

  return (
    <span
      className={`inline-flex items-center justify-center rounded-md p-1.5 ${config.bg}`}
    >
      <Icon
        className={`size-4 ${config.iconClass} ${className ?? ""}`}
      />
    </span>
  );
}
