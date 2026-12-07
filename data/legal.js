// Privacy Policy and Terms & Conditions (owner, Dec 4, 2026). Only what the website's code and content show is
// stated; there are no placeholders. Links are written as {{text|href}}. A string is a paragraph; an array is a
// bulleted list.

export const legalText = {
  eyebrow: "Legal",
  relatedLabel: "Related pages",
};

// Privacy Policy (owner, Dec 4, 2026; LEGAL-3): the owner's wording, with the form details matched to the website's
// code. Only what the code shows is stated. Update it when a form, storage or service changes.
export const privacyPolicy = {
  title: "Privacy Policy",
  metaTitle: "Privacy Policy | XVOX AI Labs",
  lead: "At XVOX AI Labs, we provide digital solutions designed by humans and powered by AI.",
  related: [
    { text: "Terms & Conditions", href: "/terms" },
    { text: "Trust and data", href: "/trust" },
  ],
  sections: [
    {
      heading: "Information We Collect",
      body: [
        "When you use our contact form, you may provide the following information:",
        [
          "Name",
          "Email Address",
          "Company",
          "Subject",
          "Phone Number (optional)",
          "Message",
          "Any additional optional details you provide, such as your interest, when you would like to start and the tools you use",
        ],
        "The pop-up contact form has no Subject field. Its subject is filled in from the topic of the button you used, or from the form’s title. A topic you chose on the website is sent with your message.",
      ],
    },
    {
      heading: "Contact Form",
      body: [
        "Our website includes a contact form for visitors who have questions or are interested in our AI solutions. The form allows visitors to share their contact details and messages.",
        "When sending is switched on, the website’s server emails your submission to our team through the Resend email service. The website does not save it to a database.",
        "When sending is switched off, the form is in demo mode and says so. Nothing is sent or stored.",
      ],
    },
    {
      heading: "Newsletter",
      body: [
        "The newsletter form in the footer asks for an email address only. When sending is switched on, the website’s server emails the address to our team through the Resend email service. The website does not save it to a database.",
        "When sending is switched off, the form is in demo mode and says so. Nothing is sent or stored.",
      ],
    },
    {
      heading: "Other Forms",
      body: [
        "The careers application asks for the role, your full name, email address, phone number, a resume file (PDF, DOC or DOCX), an optional portfolio or profile link and a short introduction. The Talent waitlist asks for an email address and an optional interest. The Safe AI self-check email form asks for an email address and sends it with your score, result and recommended review. The self-check does not email you the result.",
        "When sending is switched on, the website’s server emails what you submit in these forms to our team through the Resend email service. A resume is attached to that email. The website does not save any of it to a database.",
        "When sending is switched off, these forms are in demo mode and say so. Nothing is sent or stored.",
      ],
    },
    {
      heading: "Technical Information",
      body: [
        "When a form is sent, the server uses your IP address to limit repeated submissions. It is held temporarily in the server’s memory.",
        "If you choose a topic on the website, your browser keeps it in session storage so the contact form can show it.",
      ],
    },
    {
      heading: "Contact Information",
      body: [
        "For privacy-related questions or further information, you can reach us through:",
        "XVOX AI Labs",
        [
          "Email: {{Hello@xvoxlabs.com|mailto:Hello@xvoxlabs.com}}",
          "Phone: {{+1 607 370 0384|tel:+16073700384}}",
        ],
      ],
    },
  ],
};

export const termsAndConditions = {
  title: "Terms & Conditions",
  metaTitle: "Terms & Conditions | XVOX AI Labs",
  lead: "About the XVOX AI Labs website, what it offers and how we work.",
  related: [
    { text: "Privacy Policy", href: "/privacy" },
    { text: "Trust and data", href: "/trust" },
  ],
  sections: [
    {
      heading: "What the Website Offers",
      body: [
        "XVOX AI Labs provides digital solutions designed by humans and powered by AI. The website describes our AI agent solutions, expert services and marketplace of blueprints, Claude skills, automation packs and micro tools.",
        "Examples, example runs and sample reports show how work can look.",
      ],
    },
    {
      heading: "Demo Features",
      body: [
        [
          "The website does not currently take orders or payments",
          "Forms marked as demo mode do not send or store anything",
          "Ask Vox is a guided demo",
        ],
      ],
    },
    {
      heading: "AI Models and Approval",
      body: [
        "We use Claude, GPT, Gemini, Grok or open-weight models. We pick per job, you can choose, and agents are not tied to one provider.",
        "Every solution has a human approval step, and Sage checks outputs before they reach you.",
      ],
    },
    {
      heading: "Ownership",
      body: ["With Download and Implement, you own it. With Hire, we run it for you, and you can move to Implement later."],
    },
    {
      heading: "Support and Running Costs",
      body: [
        [
          "Hire includes monitoring and fixes",
          "Implement includes a handover and an optional care plan",
          "Model and tool costs depend on volume. We estimate them in the paid audit, before you commit to a build",
        ],
      ],
    },
    {
      heading: "Safe AI Review",
      body: ["A Safe AI Review is an expert review of what we tested, at the time we tested it. It is not a certification."],
    },
    {
      heading: "Other Tools and Websites",
      body: ["The website mentions and links to third-party tools and websites."],
    },
    {
      heading: "Contact Information",
      body: [
        "XVOX AI Labs",
        [
          "Email: {{Hello@xvoxlabs.com|mailto:Hello@xvoxlabs.com}}",
          "Phone: {{+1 607 370 0384|tel:+16073700384}}",
        ],
      ],
    },
  ],
};
