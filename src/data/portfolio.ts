import type { ComponentType } from "react";
import {
  Bike,
  Boxes,
  Brain,
  Cpu,
  Database,
  DatabaseZap,
  Dumbbell,
  FileSpreadsheet,
  MessageCircle,
  Network,
  Puzzle,
  ShieldCheck,
  Swords,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import { FaJava } from "react-icons/fa6";
import {
  SiCss,
  SiDatabricks,
  SiGit,
  SiHackerrank,
  SiHtml5,
  SiJavascript,
  SiLeetcode,
  SiMysql,
  SiPython,
  SiSnowflake,
  SiSpringboot,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { Code2, Trophy } from "lucide-react";

import photoAsset from "@/assets/mohan-krishna.webp.asset.json";
import resumeAsset from "@/assets/resume.pdf.asset.json";

export type Icon = ComponentType<{ className?: string }>;

/**
 * All portfolio content lives here. A link set to null is "not provided yet":
 * the site shows it as coming soon (or hides it) instead of pointing somewhere fake.
 */
export const profile = {
  name: "Uppalapati Mohan Krishna",
  shortName: "Mohan Krishna",
  initials: "MK",
  roles: ["Aspiring Software Developer", "Python & Java Programmer", "B.Tech IT Student"],
  tagline: "Building practical solutions through code, creativity, and continuous learning.",
  intro:
    "I am an Information Technology student passionate about software development, problem-solving, and building useful applications. I enjoy working with Python, Java, SQL, and modern web technologies while continuously improving my programming and computer science fundamentals.",
  email: "uppalapatimk@gmail.com",
  phone: "+91 8341554578",
  phoneHref: "tel:+918341554578",
  linkedin: "https://www.linkedin.com/in/mohankrishna57",
  github: null as string | null,
  resumeUrl: resumeAsset.url as string | null,
  photoUrl: photoAsset.url as string | null,
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

export const floatingTech: { label: string; icon: Icon }[] = [
  { label: "Python", icon: SiPython },
  { label: "Java", icon: FaJava },
  { label: "SQL", icon: Database },
  { label: "HTML", icon: SiHtml5 },
  { label: "CSS", icon: SiCss },
  { label: "JavaScript", icon: SiJavascript },
];

export const aboutParagraphs = [
  "I am Uppalapati Mohan Krishna, a B.Tech Information Technology student at Usha Rama College of Engineering and Technology, graduating in 2027.",
  "I have a strong interest in software development and a solid understanding of Python, Java, SQL, Database Management Systems, Operating Systems, Computer Networks, and Network Security.",
  "I have developed practical applications, including a Blood Donation Website using Python and MySQL and a Student Result Management System using Python and File Handling.",
  "I am continuously developing my technical skills, strengthening my programming fundamentals, and exploring opportunities to contribute to real-world software development projects.",
  "My goal is to begin my professional journey as a software developer and build practical, impactful technology solutions.",
];

export const highlights = [
  { value: "2023–2027", label: "B.Tech IT Student" },
  { value: "2", label: "Development Projects" },
  { value: "50+", label: "SQL Problems Solved" },
  { value: "3-Star", label: "HackerRank Python Rating" },
];

export const interests: { label: string; icon: Icon }[] = [
  { label: "Chess and strategy-based games", icon: Swords },
  { label: "Running and cycling", icon: Bike },
  { label: "Regular gym workouts", icon: Dumbbell },
  { label: "Critical thinking and problem-solving", icon: Brain },
];

export const education = [
  {
    institution: "Usha Rama College of Engineering and Technology",
    qualification: "Bachelor of Technology (B.Tech)",
    detail: "Information Technology",
    duration: "2023–2027",
    scoreLabel: "Current Percentage",
    score: "53%",
    status: "Currently Pursuing" as string | null,
  },
  {
    institution: "Sri Bhavishya Junior College",
    qualification: "Intermediate (Class XII)",
    detail: null as string | null,
    duration: "2021–2023",
    scoreLabel: "Percentage",
    score: "53%",
    status: null as string | null,
  },
  {
    institution: "Samvidha Vidhya Peeth",
    qualification: "CBSE (Class X)",
    detail: null as string | null,
    duration: "2020–2021",
    scoreLabel: "Percentage",
    score: "60%",
    status: null as string | null,
  },
];

export type Skill = { name: string; icon: Icon; highlight?: boolean };

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", icon: SiPython, highlight: true },
      { name: "Java", icon: FaJava, highlight: true },
      { name: "SQL", icon: Database, highlight: true },
      { name: "JavaScript", icon: SiJavascript },
    ],
  },
  {
    title: "Web Technologies & Frameworks",
    skills: [
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Spring Boot", icon: SiSpringboot },
    ],
  },
  {
    title: "Database",
    skills: [{ name: "MySQL", icon: SiMysql }],
  },
  {
    title: "Core Computer Science Concepts",
    skills: [
      { name: "Data Structures", icon: Boxes },
      { name: "Algorithms", icon: Workflow },
      { name: "DBMS", icon: DatabaseZap },
      { name: "Operating Systems", icon: Cpu },
      { name: "Computer Networks", icon: Network },
      { name: "Network Security", icon: ShieldCheck },
    ],
  },
  {
    title: "Development Tools",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "Visual Studio Code", icon: VscVscode },
      { name: "MS Office", icon: FileSpreadsheet },
    ],
  },
  {
    title: "Soft Skills",
    skills: [
      { name: "Communication", icon: MessageCircle },
      { name: "Teamwork", icon: Users },
      { name: "Problem Solving", icon: Puzzle },
      { name: "Quick Learning", icon: Zap },
    ],
  },
];

export type Project = {
  id: "blood-donation" | "student-results";
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  liveUrl: string | null;
  githubUrl: string | null;
};

export const projects: Project[] = [
  {
    id: "blood-donation",
    title: "Blood Donation Website",
    description:
      "Developed a responsive web application that connects blood donors with people in need of blood.",
    technologies: ["HTML", "CSS", "JavaScript", "Python", "MySQL"],
    features: [
      "Donor registration",
      "Blood request forms",
      "User-friendly interface",
      "Python backend for handling user registration",
      "Donor information management",
      "Blood request management",
      "MySQL database integration",
    ],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: "student-results",
    title: "Student Result Management System",
    description:
      "Developed a Python-based application to manage student records and automate result processing.",
    technologies: ["Python", "File Handling"],
    features: [
      "Add student records",
      "View student details",
      "Update student information",
      "Search student records",
      "Calculate total marks",
      "Calculate percentage",
      "Generate pass/fail status",
      "Modular Python functions",
    ],
    liveUrl: null,
    githubUrl: null,
  },
];

export const certifications: {
  name: string;
  issuer: string;
  description: string;
  icon: Icon;
  certificateUrl: string | null;
}[] = [
  {
    name: "Databricks Fundamentals",
    issuer: "Databricks",
    description:
      "Learned fundamental concepts of Lakehouse architecture and basic data engineering concepts.",
    icon: SiDatabricks,
    certificateUrl: null,
  },
  {
    name: "Snowflake Hands-On Essentials, Data Warehousing Workshop",
    issuer: "Snowflake",
    description:
      "Gained hands-on exposure to creating databases and warehouses and querying data using Snowflake SQL.",
    icon: SiSnowflake,
    certificateUrl: null,
  },
];

export const achievements: {
  platform: string;
  icon: Icon;
  /** Shown as an animated number; omit when there is no real figure. */
  count?: { value: number; suffix: string; unit: string };
  stars?: number;
  description: string;
  tags: string[];
  profileUrl: string | null;
}[] = [
  {
    platform: "HackerRank",
    icon: SiHackerrank,
    count: { value: 3, suffix: "", unit: "Star rating" },
    stars: 3,
    description: "Earned a 3-Star rating in Python.",
    tags: ["Python"],
    profileUrl: null,
  },
  {
    platform: "GUVI CodeKata",
    icon: Code2,
    count: { value: 450, suffix: "", unit: "Points" },
    description: "Scored 450 points in Python.",
    tags: ["Python"],
    profileUrl: null,
  },
  {
    platform: "LeetCode",
    icon: SiLeetcode,
    count: { value: 50, suffix: "+", unit: "SQL problems" },
    description: "Solved 50+ SQL problems.",
    tags: ["Queries", "Joins", "Subqueries"],
    profileUrl: null,
  },
  {
    platform: "Hackathons",
    icon: Trophy,
    description: "Participated in hackathons and coding tests.",
    tags: ["Hackathons", "Coding tests"],
    profileUrl: null,
  },
];
