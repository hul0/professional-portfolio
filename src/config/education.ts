export interface EducationItem {
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  duration: string;
  location?: string;
  description?: string;
  achievements?: string[];
  href?: string;
  imageUrl?: string;
  logoUrl?: string;
}

export const educationConfig: EducationItem[] = [
  {
    institution: "Netaji Subhas Engineering College",
    degree: "Bachelor of Technology (B.Tech)",
    fieldOfStudy: "Computer Science and Engineering (Cyber Security)",
    duration: "2025 – 2029",
    description: "Focusing on computer science fundamentals, software engineering, cybersecurity, data structures, backend engineering, and open-source software.",
    achievements: [
      "CGPA: 7.98",
      "Secured 45th rank among 30000+ students in the state level Hackathon in the year 2025-26"
    ],
    logoUrl: "https://www.nsec.ac.in/images/nsec_logo_w149xh200.png"
  }
];
