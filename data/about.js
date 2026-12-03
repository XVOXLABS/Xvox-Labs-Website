// Owner-approved About copy and stock team placeholders (Dec 2, 2026).
// Dec 3, 2026: added the illustration note, service mascots and team banner text from the owner's reference.
import { companyText } from "./companyPages";

export const about = {
  hero: {
    label: "About us",
    title: "Who we are.",
    description: "Xvox Labs is an AI-driven technology and creative solutions company helping businesses simplify operations, build digital products and create meaningful digital experiences.",
    book: { label: "Book a call", href: "/book" },
    how: { label: "How we work", href: "/how-it-works" },
    // Mascot illustration: Vox above the five core agents, in the order of the owner's reference.
    note: "Pieces first. Then the full picture.",
    team: ["scout", "sage", "relay", "quill", "beacon"],
  },
  purpose: {
    statements: [
      { title: "Our Mission", description: "To simplify business operations through AI-powered solutions, intelligent automation and human-centered technology that helps businesses grow." },
      { title: "Our Vision", description: "To build a future where every business can work smarter through AI agents, automated workflows and innovative digital solutions." },
    ],
    valuesTitle: "Our Values",
    values: [
      { title: "Innovation", description: "Build smarter solutions using AI." },
      { title: "Trust & Transparency", description: "Keep every process clear and reliable." },
      { title: "Human First", description: "Technology works better with human guidance." },
      { title: "Quality & Excellence", description: "Deliver solutions built to last." },
      { title: "Customer Success", description: "Grow together with our clients." },
    ],
  },
  services: {
    label: "What we do",
    title: "Five ways we help.",
    linkLabel: "Learn more",
    cards: [
      { agent: "relay", title: "AI Automation & Intelligent Agents", description: "AI agents and automated workflows that reduce repetitive work and improve business operations.", href: "/services/ai" },
      { agent: "sage", title: "Software & Web Development", description: "Websites, web applications, business platforms and custom software built around your needs.", href: "/services/design#web" },
      { agent: "scout", title: "UI/UX Design & Digital Products", description: "User-friendly interfaces and digital experiences designed to make technology simple.", href: "/services/design#product-design" },
      { agent: "quill", title: "Brand & Marketing Solutions", description: "Brand identity, content strategy, marketing creatives and digital growth solutions.", href: "/services/brand" },
      { agent: "beacon", title: "AI Video & Creative Production – XvoxStudio", description: "AI-powered videos, visual storytelling, advertisements and creative production directed by people.", href: "/studio" },
    ],
    all: { title: "All Services", description: "See everything we offer.", href: "/services" },
  },
  banner: {
    label: "The finished picture",
    title: "One team. Five pieces locked together.",
    description: "Scout, Sage, Relay, Quill and Beacon each do one job well. With Vox guiding and a person approving, they fit together.",
  },
  team: {
    label: "Our team",
    title: "Meet Our Team",
    notice: "Stock portraits and sample profiles illustrate the roles below.",
    portraitLabel: "Stock portrait",
    filterLabel: "Filter team profiles",
    // Accessible names for the carousel shown below 1024px.
    carousel: { role: "carousel", label: "Team profiles", previous: "Previous profile", next: "Next profile", dot: "Go to position {n} of {total}" },
    filters: [
      { id: "all", label: "All" },
      { id: "creative", label: "Creative" },
      { id: "development", label: "Development" },
      { id: "leadership", label: "Leadership" },
    ],
    founder: { name: "Founder profile", role: "Founder & CEO", image: "/images/about/founder.webp" },
    members: [
      { name: "Team Member 01", role: "Creative Lead", category: "creative", image: "/images/about/team-01.webp" },
      { name: "Team Member 02", role: "UI/UX Designer", category: "creative", image: "/images/about/team-02.webp" },
      { name: "Team Member 03", role: "Video Producer", category: "creative", image: "/images/about/team-03.webp" },
      { name: "Team Member 04", role: "Copywriter", category: "creative", image: "/images/about/team-04.webp" },
      { name: "Team Member 05", role: "Tech Lead", category: "development", image: "/images/about/team-05.webp" },
      { name: "Team Member 06", role: "Full-stack Developer", category: "development", image: "/images/about/team-06.webp" },
      { name: "Team Member 07", role: "AI Engineer", category: "development", image: "/images/about/team-07.webp" },
      { name: "Team Member 08", role: "QA Engineer", category: "development", image: "/images/about/team-08.webp" },
    ],
  },
  links: [
    { title: "Careers", description: "Open roles and how we hire.", href: companyText.aboutLinks[0] },
    { title: "Blog & Guides", description: "How-tos and notes from our builds.", href: companyText.aboutLinks[1] },
    { title: "XvoxStudio", description: "Our sister company for AI film and production.", href: companyText.aboutLinks[2] },
  ],
  closing: {
    plan: "Get your AI plan",
  },
};
