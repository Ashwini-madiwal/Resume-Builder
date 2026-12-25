import type { ResumeData } from "../types";

export const sampleResume: ResumeData = {
  personal: {
    fullName: "Alex Morgan",
    jobTitle: "Frontend Developer",
    email: "alex.morgan@email.com",
    phone: "+1 (555) 012-3456",
    location: "San Francisco, CA",
    website: "alexmorgan.dev",
    linkedin: "linkedin.com/in/alexmorgan",
    summary:
      "Curious and detail-oriented developer who enjoys turning thoughtful design into accessible, reliable web experiences. Comfortable collaborating across teams and learning new technologies.",
  },
  education: [
    {
      id: "education-1",
      school: "University of California, Berkeley",
      degree: "B.S. Computer Science",
      startDate: "2020",
      endDate: "2024",
      details: "Coursework in human-computer interaction and software engineering.",
    },
  ],
  skills: ["JavaScript", "TypeScript", "React", "HTML & CSS", "Git", "Figma"],
  experience: [
    {
      id: "experience-1",
      company: "Northstar Digital",
      position: "Frontend Developer Intern",
      startDate: "Jun 2023",
      endDate: "Dec 2023",
      details:
        "Built responsive React components for customer-facing product pages.\nPartnered with design and QA to improve accessibility and reduce UI defects.",
    },
  ],
  projects: [
    {
      id: "project-1",
      name: "Personal Finance Dashboard",
      link: "github.com/alexmorgan/finance-dashboard",
      details:
        "Designed a responsive dashboard to track monthly budgets, visualize spending, and help users set savings goals.",
    },
  ],
};
