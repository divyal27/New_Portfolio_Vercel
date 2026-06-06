import Image from "next/image"

import { TECH_STACK } from "../data/tech-stack"

function getSimpleIconKey(key: string): string {
  const mapping: Record<string, string> = {
    aws: "amazonwebservices",
    gcp: "googlecloud",
    azure: "microsoftazure",
    helm: "helm",
    argo: "argo",
    githubactions: "githubactions",
    terraform: "terraform",
    ansible: "ansible",
    prometheus: "prometheus",
    grafana: "grafana",
    elasticsearch: "elasticsearch",
    trivy: "trivy",
    sonarqube: "sonarqube",
    python: "python",
    typescript: "typescript",
    nextjs: "nextdotjs",
    tailwindcss: "tailwindcss",
    react: "react",
    docker: "docker",
    kubernetes: "kubernetes",
    jenkins: "jenkins",
    mobxstatetree: "mobxstatetree",
    redux: "redux",
    nodejs: "nodedotjs",
    bun: "bun",
    laravel: "laravel",
    postgresql: "postgresql",
    mysql: "mysql",
    mongodb: "mongodb",
    redis: "redis",
    git: "git",
    figma: "figma",
    photoshop: "adobephotoshop",
    radixui: "radixui",
    motion: "motion",
    shadcnui: "shadcnui",
    tanstack: "tanstack",
    cursor: "cursor",
    chatgpt: "openai",
    claude: "claude",
  }
  return mapping[key] || key
}

export function TechStack() {
  return (
    <div>
      <h3 className="sr-only">Tech Stack</h3>

      <div className="p-4">
        <ul className="flex flex-wrap gap-2">
          {TECH_STACK.map((tech) => {
            const iconKey = getSimpleIconKey(tech.key)
            return (
              <li key={tech.key} className="flex">
                <a
                  href={tech.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={tech.title}
                  className="flex items-center gap-1.5 rounded-full bg-zinc-50 px-1.5 py-0.5 font-mono text-xs text-foreground ring-1 ring-border/80 select-none dark:bg-zinc-900 [&_img]:size-3.5"
                >
                  <Image
                    src={`https://cdn.simpleicons.org/${iconKey}`}
                    alt={`${tech.title} icon`}
                    width={14}
                    height={14}
                    unoptimized
                  />
                  {tech.title}
                </a>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="flex h-px" />
    </div>
  )
}
