import type { Faq } from "@/content/faq";

// Atlantis's own site has no camera copy yet, so nothing here names brands,
// storage lengths, phone viewing or monitoring as a promise. Where the answer
// depends on the system chosen, the copy says to ask.
export const securitySystems = {
  path: "/security-systems",
  title: "Business Security Camera Systems | Atlantis",
  description:
    "Security cameras planned around what your business needs to see. Atlantis runs the cable, sets the cameras up on your network and looks after them with your phones.",
  summary: "Cameras planned, cabled and set up on your network.",
  heroBody:
    "Atlantis plans your cameras around what you need to see, runs the cable behind them and sets them up on your network. The team behind your phones looks after them too.",
  photo: {
    src: "/images/security-camera-technician-mounting-camera-outside-business.jpg",
    alt: "Technician setting up a security camera on the outside wall of a business",
  },
  cameraPhoto: {
    src: "/images/security-camera-mounted-on-office-ceiling-wide.jpg",
    alt: "Technician fitting a dome camera to an office ceiling",
    position: "object-[40%_center]",
  },
  zones: [
    { place: "Entrances and exits", answers: "Who came in, who left, and when." },
    { place: "Front desk and registers", answers: "What happened at the counter, and who was there." },
    { place: "Parking and loading areas", answers: "Vehicles, deliveries and activity after hours." },
    { place: "Storage and back rooms", answers: "Who went near your stock and equipment." },
    { place: "Hallways and shared spaces", answers: "How people move through the building." },
  ],
  parts: [
    {
      title: "Cable to every camera",
      body: "Each camera gets its own run back to your network closet, planned with the rest of your cabling.",
      link: { label: "About network cabling", href: "/network-cabling" },
    },
    {
      title: "Their own network",
      body: "Cameras are kept apart from your computers and card readers, so video doesn’t compete with your calls.",
      link: { label: "About network security", href: "/it-services/network-security" },
    },
    {
      title: "Viewing and recording",
      body: "We set up who can view the cameras and where footage is kept, around how your business works.",
      link: undefined,
    },
  ],
  faqs: [
    {
      question: "Can you use the cameras we already have?",
      answer:
        "Often, depending on their age and type. Tell us what you have and we’ll tell you what can stay and what should be replaced.",
    },
    {
      question: "Will cameras slow down our network or calls?",
      answer:
        "Not when they’re set up properly. We keep cameras on their own network, so video doesn’t compete with your phone calls.",
    },
    {
      question: "Can we view the cameras from a phone?",
      answer:
        "Ask us. Viewing options depend on the cameras and recorder you choose. We’ll set up access for the people who need it.",
    },
    {
      question: "How long is footage kept?",
      answer:
        "It depends on how many cameras you have and how much storage you choose. Tell us how far back you need to look, and we’ll plan around it.",
    },
    {
      question: "How is a camera system priced?",
      answer:
        "It depends on how many cameras you need and where they go. Contact us and we’ll put together a quote for your business.",
    },
  ] satisfies Faq[],
};
