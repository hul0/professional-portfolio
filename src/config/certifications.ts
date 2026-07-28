export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  credentialId?: string;
  imageUrl?: string;
  logoUrl?: string;
  skills?: string[];
}

export const certificationsConfig: CertificationItem[] = [
  {
    id: "intro-to-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Network Academy",
    logoUrl: "/badges/intro-to-cyber.png",
    issueDate: "2025",
    credentialUrl: "https://www.credly.com/badges/9375593c-39aa-4cd0-9dcf-99125b7cea32",
    skills: ["Cybersecurity", "Network Security", "Security Principles", "Data Protection"],
    imageUrl: "/certificates/cisco-introduction-to-cybersecurity.jpg"
  },
  {
    id: "cisco-ethical-hacker",
    title: "Ethical Hacker",
    issuer: "Cisco Network Academy",
    logoUrl: "/badges/cisco-ethical-hacker.png",
    issueDate: "2025",
    credentialUrl: "https://www.credly.com/badges/3fe9f5e2-8f1d-4237-a229-18655b4c3417",
    skills: ["Ethical Hacking", "Penetration Testing", "Reconnaissance", "Vulnerability Assessment", "Social Engineering", "Web Application Pentesting", "Network Pentesting", "Wireless Pentesting", "Report Writing"],
    imageUrl: "/certificates/cisco-ethical-hacker.jpg"
  }
];
