// Careers page content (owner, Dec 2, 2026). The roles, their descriptions and skills, the four hiring steps and the
// hero text come from the owner's reference image and are approved by the owner as the real content. The reference
// also named a location, employment type and experience level for each role; none of them is confirmed, so they
// are not shown. There is no application service yet, so the form runs in demo mode: it validates, previews the
// resume and says plainly that nothing was sent or stored (AGENTS.md, demo mode). The earlier prototype stub for
// this page stays in data/pages/careers.js.
export const careersText = {
  eyebrow: "Careers",
  title: "Build the future with us.",
  lead: "Join us in exploring the intersection of artificial intelligence, design and technology to create meaningful solutions.",
  seeRoles: "See open roles ↓",
  howToApply: "How to apply",
  rolesEyebrow: "Open roles",
  rolesTitle: "Explore opportunities.",
  skills: "Skills",
  apply: "Apply now →",
  hireEyebrow: "Hiring process",
  hireTitle: "How we hire.",
  applyEyebrow: "How to apply",
  applyTitle: "Ready to join us?",
  applyLead: "Choose a role above, or send a general application. We read every application.",
  applyButton: "Apply now →",
};

export const roles = [
  {
    id: "front-end-developer", title: "Front-end Developer", department: "Engineering",
    description: "Build responsive, accessible web interfaces and turn Figma designs into reusable components. Integrate APIs and test across devices.",
    skills: "HTML, CSS, JavaScript, React or Next.js, Git; familiarity with accessibility.",
  },
  {
    id: "back-end-developer", title: "Back-end Developer", department: "Engineering",
    description: "Develop APIs, databases and server-side services. Integrate third-party tools, implement authentication and maintain reliable workflows.",
    skills: "Node.js or Python, REST APIs, SQL, Git; understanding of security and testing.",
  },
  {
    id: "video-editor", title: "Video Editor", department: "Creative",
    description: "Edit short-form videos, promotional content and AI-assisted creative assets. Handle pacing, sound, subtitles, colour and export formats.",
    skills: "Premiere Pro, DaVinci Resolve or equivalent; storytelling and a relevant showreel.",
  },
  {
    id: "graphic-designer", title: "Graphic Designer", department: "Design",
    description: "Create brand assets, social media graphics, campaign visuals and digital layouts. Maintain visual consistency and prepare production-ready files.",
    skills: "Figma, Photoshop or Illustrator; typography, composition and a portfolio.",
  },
  {
    id: "seo-specialist", title: "SEO Specialist", department: "Marketing",
    description: "Research keywords, optimise on-page content, review technical SEO and track organic performance. Recommend improvements based on search data.",
    skills: "Google Search Console, analytics, keyword research, technical SEO fundamentals.",
  },
];

export const hiringSteps = [
  { title: "Application Review", text: "We read every application." },
  { title: "Introductory Interview", text: "A short conversation about you and the role." },
  { title: "Role-Specific Assessment", text: "A practical task relevant to the work." },
  { title: "Final Discussion", text: "We talk it through and make a decision." },
];

// Roles offered in the application form's dropdown (owner, Dec 2, 2026). The open-role cards above are a subset.
export const applicationRoles = [
  "Front-end Developer",
  "Back-end Developer",
  "Full Stack Developer",
  "UI/UX Designer",
  "AI Automation Engineer",
  "AI Product Designer",
  "Video Editor",
  "Graphic Designer",
  "SEO Specialist",
  "Other",
];

export const applyForm = {
  kicker: "Apply for",
  general: "General application",
  role: "Applying for role",
  rolePlaceholder: "Select a role",
  name: "Full name",
  email: "Email address",
  phone: "Phone number",
  resume: "Resume",
  resumeTitle: "Upload your resume",
  resumeHint: "PDF, DOC or DOCX, up to 4 MB",
  resumeChange: "Replace",
  resumeRemove: "Remove file",
  link: "Portfolio, GitHub or LinkedIn URL",
  optional: "optional",
  intro: "Short introduction",
  introPlaceholder: "Tell us a little about yourself",
  submit: "Submit application",
  close: "Close application form",
  errors: {
    role: "Select the role you are applying for.",
    name: "Enter your full name.",
    email: "Enter a valid email address.",
    phone: "Enter a valid phone number.",
    resume: "Upload your resume as a PDF, DOC or DOCX file.",
    resumeSize: "The file is larger than 4 MB.",
    link: "Enter a full web address, for example https://github.com/name.",
    intro: "Write a short introduction.",
  },
  summary: "Please check the highlighted fields.",
  doneTitle: "Thanks, {name}.",
  doneRole: "Role: {role}",
  doneText: "Demo mode: this form doesn't send or store anything yet. Your application was not submitted.",
  doneClose: "Close",
  // Wording for the sending states (drafted for the form integration, Dec 2026; awaiting the owner's review).
  // doneText above is shown only while sending is switched off (demo mode).
  sending: "Submitting…",
  doneSent: "We've received your application.",
  failed: "Your application couldn't be sent. Please try again, or email hello@xvoxlabs.com.",
};

export const RESUME_TYPES = [".pdf", ".doc", ".docx"];
// 4 MB: the hosting limit on a request body is about 4.5 MB, and the form fields travel with the file.
export const RESUME_MAX_BYTES = 4 * 1024 * 1024;
