export type Project = {
  id: string;
  name: string;
  category: string;
  color: "yellow" | "blue" | "accent";
  description: string;
  image: { src: string; alt: string; width: number; height: number };
  links: readonly { label: string; href: string }[];
};

export const profile = {
  name: "Anirudh P V",
  email: "anirudhpv03@gmail.com",
  github: "https://github.com/anirudhpv03",
  linkedin: "https://www.linkedin.com/in/anirudh-pv/",
};

export const portrait = {
  src: "/images/anirudh-seated.webp",
  alt: "Anirudh P V sitting in a black office chair, playing with a yo-yo",
  width: 864,
  height: 1152,
};

export const projects: readonly Project[] = [
  {
    id: "mern-apps",
    name: "MERN Stack Apps",
    category: "Web & Mobile",
    color: "yellow",
    description: "Built secure MERN stack web and mobile apps, plus V-BANK-APP—an intentionally vulnerable banking web app for learners practicing cybersecurity and VAPT.",
    image: { src: "/images/projects/v-bank-app.webp", alt: "Secure MERN stack web and mobile application interface with V-BANK-APP security checks", width: 1344, height: 756 },
    links: [
      { label: "GitHub", href: "https://github.com/anirudhpv03" },
    ],
  },
  {
    id: "vapt-lab",
    name: "Web App Security Lab",
    category: "VAPT & Pentesting",
    color: "blue",
    description: "End-to-end penetration testing across DVWA, OWASP Juice Shop, and custom targets—validating SQLi, XSS, CSRF, and IDOR with Burp Suite, SQLMap, and OWASP ZAP.",
    image: { src: "/images/projects/vapt-lab.webp", alt: "Web application security testing workspace showing HTTP requests and OWASP Top 10 findings", width: 1344, height: 756 },
    links: [
      { label: "GitHub", href: "https://github.com/anirudhpv03" },
    ],
  },
  {
    id: "siem-lab",
    name: "Attack & SIEM Lab",
    category: "Simulation & Detection",
    color: "accent",
    description: "Cyber attack simulation and monitoring lab using Kali Linux, Ubuntu Server, and Splunk Enterprise—documenting manual exploits with PoCs and CVSS risk ratings.",
    image: { src: "/images/projects/siem-lab.webp", alt: "Splunk SIEM monitoring dashboard displaying attack telemetry and Linux event logs", width: 1344, height: 756 },
    links: [
      { label: "GitHub", href: "https://github.com/anirudhpv03" },
    ],
  },
];

export const experience = [
  {
    period: "Aug – Present",
    title: "Jr. Security Analyst",
    place: "Hackware Security Solutions",
    detail: "Proxmox VE labs & VAPT",
    skills: ["Proxmox VE", "VAPT", "Linux"],
  },
  {
    period: "Jan 2026",
    title: "Cybersecurity Intern",
    place: "Shadowfox",
    detail: "Web app pentesting & OSINT",
    skills: ["Burp Suite", "Nmap", "OWASP"],
  },
  {
    period: "2023 – 2025",
    title: "Master of Computer Applications",
    place: "RVS College of Arts and Science",
    detail: "Postgraduate study (CGPA 8.3)",
    skills: ["Network Security", "Python"],
  },
] as const;
