
import { Experience, Project, SkillCategory, Certification } from './types';

export const DATA = {
  name: "SARITHA YADAV AVULA",
  firstName: "Saritha",
  lastName: "Avula",
  title: "Precision-Driven Systems Designer",
  subtitle: "Architecting intuitive experiences through the lens of Quality Engineering. ECE Graduate with a focus on high-fidelity interaction and technical reliability.",
  email: "sarithaavula3146@gmail.com",
  phone: "+91 93927 02550",
  location: "Chennai, India",
  linkedin: "https://linkedin.com",
  summary: "A multidisciplinary designer transitioning from Electronic & Communication Engineering to UI/UX. I leverage my background in Quality Engineering at Nordex to build digital products that are not only beautiful but technically robust and user-verified.",
  
  philosophy: [
    {
      title: "Quality First",
      description: "My experience in Quality Engineering ensures that every design component follows a rigorous standard of consistency and reliability."
    },
    {
      title: "Technical Depth",
      description: "With a background in ECE, I understand the underlying systems—from PCB layouts to 5G simulations—enabling me to bridge the gap between design and development."
    },
    {
      title: "Human Centered",
      description: "Designing for users means understanding their friction. I use data-driven insights to create flows that feel natural and effortless."
    }
  ],

  experiences: [
    {
      role: "Quality Engineer",
      company: "Nordex India Private Limited",
      duration: "Aug 2024 - Present",
      points: [
        "Leading quality inspections for high-stakes industrial components, ensuring 100% compliance with international safety and performance standards.",
        "Developing and implementing standard operating procedures (SOPs) that reduced production rework by 15% in the first quarter.",
        "Utilizing Root Cause Analysis (RCA) and CAPA frameworks to identify and eliminate systemic defects in the manufacturing lifecycle.",
        "Facilitating cross-functional workshops between production and engineering teams to align on quality benchmarks."
      ]
    },
    {
      role: "UI/UX Design Intern",
      company: "XAKAL Pre-placement Training",
      duration: "Feb 2024 – Apr 2024",
      points: [
        "Spearheaded the design of high-fidelity prototypes for three distinct web applications, focusing on conversion-led user flows.",
        "Conducted extensive competitor research and user interviews to define personas and information architectures for client projects.",
        "Iterated on design systems to ensure cross-platform consistency between mobile and desktop environments.",
        "Presented design solutions to stakeholders, balancing user needs with business goals and technical constraints."
      ]
    },
    {
      role: "Embedded Systems Intern",
      company: "Wiztech Automation Solutions",
      duration: "Mar 2024",
      points: [
        "Analyzed peripheral interfacing logic for microcontrollers, focusing on LCD and ADC data processing.",
        "Applied C programming fundamentals to optimize real-time data acquisition routines."
      ]
    },
    {
      role: "PCB Design Intern",
      company: "TVS Training Center",
      duration: "Sep 2023",
      points: [
        "Conceptualized and executed PCB layouts using Proteus, ensuring signal integrity and thermal efficiency.",
        "Collaborated on hardware debugging and assembly for prototype validation."
      ]
    }
  ] as Experience[],

  projects: [
    {
      id: "1",
      title: "Industrial Interface System",
      year: "2025",
      category: "UX / Quality Systems",
      description: "A comprehensive UI/UX overhaul of internal quality tracking tools, applying engineering rigor to digital workflows to minimize human error.",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1200"
    },
    {
      id: "2",
      title: "Metasurface 5G Antenna",
      year: "2024",
      category: "Hardware Design",
      description: "Advanced simulation and design of 5G antennas using Python and MATLAB, achieving optimized gain and radiation patterns for high-frequency bands.",
      image: "https://images.unsplash.com/photo-1516192515344-82507204fa6f?auto=format&fit=crop&q=80&w=1200"
    },
    {
      id: "3",
      title: "Pocket Cube Satellite",
      year: "2024",
      category: "Aerospace / IoT",
      description: "Miniaturized satellite prototype integrating IoT sensors for campus-wide environmental monitoring and data transmission.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200"
    }
  ] as Project[],

  skillCategories: [
    {
      title: "Design Systems",
      skills: ["Figma Mastery", "Adobe XD", "Design Systems Architecture", "Information Architecture", "Wireframing", "Interaction Design"]
    },
    {
      title: "Technical Engineering",
      skills: ["C Programming", "Python for Data", "MATLAB Simulation", "Proteus PCB", "Embedded Systems", "Hardware Debugging"]
    },
    {
      title: "Quality & Strategy",
      skills: ["Quality Assurance (QA)", "Root Cause Analysis", "Standardization", "User Research", "Agile Methodology", "Process Optimization"]
    }
  ] as SkillCategory[],

  certifications: [
    { name: "Embedded System Internship Training", issuer: "Phoenix Softech" },
    { name: "Data Analytics & Visualization", issuer: "Sphark Technologies" },
    { name: "Arduino with IoT Applications", issuer: "Wiztech Automation" },
    { name: "Foundations of IoT", issuer: "Simplilearn" },
    { name: "Advanced Excel for Data Management", issuer: "Great Learning" },
    { name: "Academic Excellence in Design", issuer: "Dr. M.G.R. Educational Inst." }
  ] as Certification[]
};
