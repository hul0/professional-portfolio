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
    id: "cert-1",
    title: "Cybersecurity & Network Security Fundamentals",
    issuer: "Coursera / Educational Provider",
    issueDate: "2025",
    credentialUrl: "https://example.com",
    skills: ["Cybersecurity", "Network Security", "Linux"]
  }
];
