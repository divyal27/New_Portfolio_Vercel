import {
  CodeXmlIcon,
  WrenchIcon,
} from "lucide-react"

import type { Experience } from "../types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "hisanlabs",
    companyName: "Hisan Labs",
    companyWebsite: "https://hisanlabs.com",
    positions: [
      {
        id: "1",
        title: "DevOps Intern",
        employmentPeriod: {
          start: "2024",
        },
        employmentType: "Internship",
        icon: <WrenchIcon />,
        description:
          "- Automated infrastructure provisioning using Ansible, reducing deployment time by 60%\n- Reduced Mean Time to Resolution (MTTR) by 35% through improved monitoring and alerting\n- Built CI/CD pipelines using GitHub Actions and Jenkins for automated testing and deployment\n- Managed Kubernetes clusters for microservices deployment with zero-downtime releases",
        skills: [
          "Ansible",
          "Kubernetes",
          "GitHub Actions",
          "Jenkins",
          "Prometheus",
          "Grafana",
          "Docker",
          "Terraform",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "widesoftech",
    companyName: "Widesoftech",
    companyWebsite: "https://widesoftech.com",
    positions: [
      {
        id: "1",
        title: "Full Stack Intern",
        employmentPeriod: {
          start: "2023",
          end: "2024",
        },
        employmentType: "Internship",
        icon: <CodeXmlIcon />,
        description:
          "- Worked on live platform InternMeets handling real-time user interactions\n- Developed and maintained RESTful APIs using Python and Flask\n- Implemented database solutions and optimized query performance",
        skills: [
          "Python",
          "Flask",
          "REST APIs",
          "Databases",
          "Full Stack",
        ],
      },
    ],
  },
]
