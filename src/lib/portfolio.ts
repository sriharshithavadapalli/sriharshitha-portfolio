export const profile = {
  name: "Sri Harshitha Vadapalli",
  location: "East Godavari, Andhra Pradesh, India",
  email: "sriharshithavadapalli@gmail.com",
  phone: "+91 94931 06789",
  phoneHref: "tel:+919493106789",
  linkedin: "https://www.linkedin.com/in/sri-harshitha-vadapalli",
  linkedinLabel: "sri-harshitha-vadapalli",
  github: "https://github.com/sriharshithavadapalli",
  githubLabel: "sriharshithavadapalli",
  quote: "I love turning ideas into things that work.",
};

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  status: "Completed" | "In progress";
  highlights: string[];
  tech: string[];
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "JanConnect AI",
    subtitle: "Multilingual Communication Platform",
    description:
      "An AI-powered multilingual communication platform that streamlines campaign creation, audience management and multilingual content delivery.",
    status: "Completed",
    highlights: [
      "AI-driven translation for reaching diverse audiences",
      "Sentiment analysis on audience responses",
      "Personalized content generation for each campaign",
    ],
    tech: ["React.js", "FastAPI", "Python", "SQLite", "NLP", "AI"],
    repo: "https://github.com/sriharshithavadapalli/AI-Multilingual-Communication-System",
  },
  {
    title: "Hallucination Detection & Correction",
    subtitle: "Paragraph-level checks for trustworthy large language models",
    description:
      "A Generative AI system that detects and corrects hallucinations in AI-generated paragraphs using large language models and natural language processing.",
    status: "In progress",
    highlights: [
      "Identifies factual inaccuracies in generated text",
      "Verifies generated information",
      "Improves the reliability of AI-generated content",
    ],
    tech: ["Python", "Generative AI", "LLMs", "NLP", "Prompt Engineering", "REST APIs"],
  },
  {
    title: "Python Quiz Website",
    subtitle: "A simple, clean quiz with scoring",
    description:
      "A simple and clean quiz website built with HTML, CSS, JavaScript and Python. It walks the user through the questions, keeps score along the way and shows the result in an easy-to-use interface.",
    status: "Completed",
    highlights: [
      "Scoring that adds up as each answer is given",
      "Clean, distraction-free user interface",
      "Simple flow from the first question to the final score",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Python", "Flask", "Responsive Design"],
  },
  {
    title: "Smart Unit Converter",
    subtitle: "Quick, accurate unit conversions in the browser",
    description:
      "A simple, interactive web application developed using HTML, CSS and JavaScript. It allows users to convert different measurement units quickly and accurately without manual calculations.",
    status: "Completed",
    highlights: [
      "Converts length, weight, time, temperature and data",
      "Quick, accurate results with no manual calculation",
      "Simple, interactive interface",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "DOM Manipulation", "Responsive Design"],
  },
];

export type Internship = {
  title: string;
  organisation: string;
  /** Shown above the organisation: the dates, or the format when no dates are known. */
  period: string;
  description: string;
  tags: string[];
};

export const internships: Internship[] = [
  {
    title: "Artificial Intelligence Intern",
    organisation: "Infosys Springboard",
    period: "Jun 2026 – Aug 2026",
    description:
      "A 2-month virtual internship focused on AI/ML concepts, full-stack development and web application fundamentals. Developed an AI-based multilingual communication platform using NLP, multilingual translation, audience segmentation and sentiment analysis.",
    tags: ["AI / ML", "Full-stack development", "NLP", "Sentiment analysis"],
  },
  {
    title: "Google Cloud Generative AI Intern",
    organisation: "SmartBridge · Google for Developers",
    period: "May 2026 – Jul 2026",
    description:
      "Developed an AI-driven emotion detection and personalized learning support platform using Python, BERT and NLP. Built an end-to-end solution to classify learner emotions and generate personalized recommendations using Generative AI.",
    tags: ["Python", "BERT", "NLP", "Generative AI"],
  },
  {
    title: "Full Stack Development using Python",
    organisation: "Datavalley India Pvt. Ltd.",
    period: "May 2026 – Jun 2026",
    description:
      "A virtual internship in full-stack development using Python. Built a College Management System as the internship project.",
    tags: ["Python", "Full-stack development", "College Management System"],
  },
];

export type Certification = { issuer: string; title: string };

export const certifications: Certification[] = [
  { issuer: "Oracle", title: "Oracle Certified Foundations Associate — Agentic AI" },
  { issuer: "ServiceNow", title: "ServiceNow CIS — Data Foundations (CMDB & CSDM)" },
  { issuer: "Amazon Web Services", title: "AWS Certified Cloud Practitioner (CLF-C02)" },
  { issuer: "Copado", title: "Copado Salesforce DevOps Certification" },
  { issuer: "Infosys Springboard", title: "AI Primer Certification" },
  { issuer: "Cisco Networking Academy", title: "Python Essentials 1" },
  { issuer: "Cisco Networking Academy", title: "Python Essentials 2" },
];

export const skills: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["Python", "C"] },
  { label: "Web", items: ["HTML5", "CSS3", "JavaScript", "REST APIs"] },
  { label: "Frameworks", items: ["React.js", "FastAPI"] },
  { label: "Database", items: ["MySQL"] },
  { label: "Tools", items: ["Git", "GitHub", "VS Code", "Swagger UI"] },
  { label: "Concepts", items: ["OOP", "Generative AI", "LLMs", "Prompt Engineering", "NLP"] },
];

export const education = [
  {
    when: "Expected 2027",
    score: "CGPA 7.6 / 10",
    title: "B.Tech in Computer Science and Engineering",
    place: "Swarnandhra College of Engineering and Technology",
  },
  {
    when: "2024",
    score: "82%",
    title: "Diploma in Computer Engineering",
    place: "Swarnandhra College of Engineering and Technology",
  },
];

export const strengths = [
  "Problem-Solving & Analytical Thinking",
  "Quick Learning & Adaptability",
  "Communication Skills",
];

export const hobbies = ["Exploring Different Music Genres", "Watching Movies"];
