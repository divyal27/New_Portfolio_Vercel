import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Divyal",
  lastName: "Padalkar",
  displayName: "Divyal Padalkar",
  username: "divyal27",
  gender: "male",
  pronouns: "he/him",
  bio: "DevOps & SRE Engineer building scalable, reliable, and automated cloud systems",
  flipSentences: [
    "DevOps Engineer",
    "SRE Engineer",
    "Cloud Architect",
    "Infrastructure Automator",
  ],
  address: "Pune, India",
  phoneNumber: "KzkxNzQ5ODg0MTUyOA==", // base64 encoded "+917498841528"
  email: "ODg4ZGl2eWFsLjNAZ21haWwuY29t", // base64 encoded "888divyal.3@gmail.com"
  website: "https://portfolio-vercel-divyal-s.vercel.app",
  jobTitle: "DevOps & SRE Engineer",
  jobs: [
    {
      title: "DevOps Intern",
      company: "Hisan Labs",
      website: "https://hisanlabs.com",
      experienceId: "hisanlabs",
    },
    {
      title: "Full Stack Intern",
      company: "Widesoftech",
      website: "https://widesoftech.com",
      experienceId: "widesoftech",
    },
  ],
  about: `
- Engineering student by degree, reliability engineer by mindset.
- I'm Divyal Padalkar, based in Pune, currently pursuing B.E. Computer Engineering at SPPU while gaining real-world exposure through a DevOps internship at Hisan Labs. I've also built full-stack products — including InternMeets, a live platform connecting students with opportunities.
- My focus has shifted from building features to building systems — monitoring, alerting, incident response, and the practices that keep services running at scale. I'm drawn to the SRE discipline because it treats reliability as an engineering problem, not a firefighting exercise.
- I thrive at the intersection of development and operations, and I'm actively targeting SRE and DevOps roles where I can grow with production systems from day one.
`,
  avatar: "https://avatars.githubusercontent.com/u/105364742?v=4",
  avatarVariants: {
    lightOff: "https://avatars.githubusercontent.com/u/105364742?v=4",
    lightOn: "https://avatars.githubusercontent.com/u/105364742?v=4",
    darkOff: "https://avatars.githubusercontent.com/u/105364742?v=4",
    darkOn: "https://avatars.githubusercontent.com/u/105364742?v=4",
  },
  ogImage: "https://avatars.githubusercontent.com/u/105364742?v=4",
  namePronunciationUrl: "",
  timeZone: "Asia/Kolkata",
  keywords: [
    "divyal27",
    "divyal padalkar",
    "devops",
    "sre",
    "kubernetes",
    "terraform",
    "cloud",
    "aws",
    "docker",
    "ci-cd",
  ],
  dateCreated: "2025-01-01", // YYYY-MM-DD
}
