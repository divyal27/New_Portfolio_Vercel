import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "aiops-log-analyzer",
    title: "AIOps Log Analyzer",
    period: {
      start: "01.2026",
    },
    link: "https://github.com/DivyalPadalkar/aiops-log-analyzer",
    skills: [
      "Python",
      "Ollama",
      "Kubernetes",
      "Prometheus",
      "Grafana",
      "AI/ML",
    ],
    description: `AI-powered log analysis platform using Ollama LLMs to detect anomalies, predict failures, and auto-remediate incidents in real-time.`,
    isExpanded: true,
  },
  {
    id: "chatbot-ui",
    title: "Chatbot UI",
    period: {
      start: "01.2026",
    },
    link: "https://github.com/DivyalPadalkar/chatbot-ui",
    skills: [
      "React",
      "TypeScript",
      "Docker",
      "Kubernetes",
      "FastAPI",
    ],
    description: `Production-ready conversational AI interface with streaming responses, session management, and deployment via Docker + Kubernetes.`,
  },
  {
    id: "ecommerce-microservices",
    title: "Ecommerce Microservices",
    period: {
      start: "03.2024",
    },
    link: "https://github.com/DivyalPadalkar/ecommerce-microservices",
    skills: [
      "Go",
      "Docker",
      "Kubernetes",
      "ArgoCD",
      "AWS EKS",
    ],
    description: `Cloud-native ecommerce platform with 5+ microservices, ArgoCD GitOps deployment, service mesh, and distributed tracing on AWS EKS.`,
  },
  {
    id: "self-healing-cicd-pipeline",
    title: "Self-Healing CI/CD Pipeline",
    period: {
      start: "01.2025",
    },
    link: "https://github.com/DivyalPadalkar/self-healing-cicd-pipeline",
    skills: [
      "Jenkins",
      "Terraform",
      "ArgoCD",
      "GitHub Actions",
      "Ansible",
    ],
    description: `Intelligent pipeline that detects build failures, auto-rollbacks via ArgoCD, sends Slack alerts, and re-triggers jobs using Jenkins + Terraform.`,
  },
  {
    id: "resume-builder",
    title: "Resume Builder",
    period: {
      start: "01.2025",
    },
    link: "https://github.com/divyal27/resume-builder",
    skills: [
      "AI",
      "Gemini",
      "Next.js",
      "TypeScript",
      "Vercel",
    ],
    description: `AI-powered resume builder with Gemini AI for smart, customizable resume creation.`,
  },
  {
    id: "devsecops-ai-project",
    title: "DevSecOps AI Project",
    period: {
      start: "03.2025",
    },
    link: "https://github.com/divyal27/devsecops-ai-project",
    skills: [
      "DevSecOps",
      "Security",
      "AI",
      "CI/CD",
      "Shell",
    ],
    description: `DevSecOps pipeline integrating AI-driven security scanning and compliance checks.`,
  },
  {
    id: "jenkins-ansible-pipeline",
    title: "Jenkins Ansible Pipeline",
    period: {
      start: "02.2025",
    },
    link: "https://github.com/divyal27/jenkins-ansible-pipeline",
    skills: [
      "Jenkins",
      "Ansible",
      "Automation",
      "HCL",
    ],
    description: `Jenkins pipeline automation with Ansible for configuration management and deployment.`,
  },
  {
    id: "awesome-llm-apps",
    title: "Awesome LLM Apps",
    period: {
      start: "01.2025",
      end: "12.2025",
    },
    link: "https://github.com/divyal27/awesome-llm-apps",
    skills: [
      "LLM",
      "AI Agents",
      "RAG",
      "OpenAI",
      "Anthropic",
      "Gemini",
    ],
    description: `Collection of awesome LLM apps with AI Agents and RAG using OpenAI, Anthropic, Gemini and open-source models.`,
  },
]
