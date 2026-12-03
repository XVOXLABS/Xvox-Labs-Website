// Owner-approved About copy and stock team placeholders (Dec 2, 2026).
// Dec 3, 2026 (owner): the team is a one-at-a-time showcase; the filters are gone.
// Dec 3, 2026: added the illustration note and team banner text from the owner's reference.
// Dec 3, 2026 (owner): the "Our Values" block and, later, the whole "Five ways we help" section are removed,
// as are the Careers, Blog & Guides and XvoxStudio cards.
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
  },
  banner: {
    label: "The finished picture",
    title: "One team. Five pieces locked together.",
    description: "Scout, Sage, Relay, Quill and Beacon each do one job well. With Vox guiding and a person approving, they fit together.",
  },
  team: {
    label: "The team",
    portraitLabel: "Stock portrait",
    stockNote: "Stock portraits and sample profiles illustrate these roles.",
    text: {
      role: "carousel", label: "Team members", previous: "Previous team member", next: "Next team member",
      dot: "Show {name}, {role}", status: "{name}, {role}. {n} of {total}",
      x: "{name} on X", linkedin: "{name} on LinkedIn", email: "Email {name}",
    },
    // One record per person, in showing order. Replace the samples with real details when the owner supplies them.
    // Optional: bio: "…", location: "…", links: { x: "https://…", linkedin: "https://…", email: "name@…" }.
    // Set stock: false (or remove it) once the name and portrait are real.
    members: [
      { name: "Founder profile", role: "Founder & CEO", image: "/images/about/founder.webp", stock: true },
      { name: "Team Member 01", role: "Creative Lead", image: "/images/about/team-01.webp", stock: true },
      { name: "Team Member 02", role: "UI/UX Designer", image: "/images/about/team-02.webp", stock: true },
      { name: "Team Member 03", role: "Video Producer", image: "/images/about/team-03.webp", stock: true },
      { name: "Team Member 04", role: "Copywriter", image: "/images/about/team-04.webp", stock: true },
      { name: "Team Member 05", role: "Tech Lead", image: "/images/about/team-05.webp", stock: true },
      { name: "Team Member 06", role: "Full-stack Developer", image: "/images/about/team-06.webp", stock: true },
      { name: "Team Member 07", role: "AI Engineer", image: "/images/about/team-07.webp", stock: true },
      { name: "Team Member 08", role: "QA Engineer", image: "/images/about/team-08.webp", stock: true },
    ],
  },
  closing: {
    plan: "Get your AI plan",
  },
};
