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
    "Atlantis plans your cameras around what you need to see, runs the cable behind them and sets them up on your network. The team behind your phones supports them too.",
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
  // Camera types, not models: no brands or specs are confirmed, so each card
  // says what the type is good for and asks people to talk to us.
  cameras: [
    {
      slug: "dome",
      name: "Dome camera",
      mount: "Indoor, ceiling or wall",
      body: "A low-profile camera under a protective dome. It’s hard to tell which way it’s pointing, and hard to knock out of place.",
      goodFor: ["Front desks and registers", "Offices and hallways", "Shops and waiting areas"],
      image: { src: "/images/security-camera-dome-on-office-ceiling.jpg", alt: "Dome security camera mounted on an office ceiling", position: "object-[60%_40%]" },
    },
    {
      slug: "turret",
      name: "Turret camera",
      mount: "Indoor or outdoor",
      body: "A ball-shaped camera in an open mount. Easy to aim, with no dome cover to catch glare.",
      goodFor: ["Entrances and lobbies", "Elevators and corridors", "Under eaves and overhangs"],
      image: { src: "/images/security-camera-turret-in-elevator.jpg", alt: "Turret security camera mounted in the ceiling of an elevator", position: "object-[45%_40%]" },
    },
    {
      slug: "bullet",
      name: "Bullet camera",
      mount: "Outdoor, wall mount",
      body: "A long camera on a wall bracket, easy to see from a distance. Being seen is part of the point: it tells people the area is watched.",
      goodFor: ["Parking areas", "Building corners and fences", "Loading areas"],
      image: { src: "/images/security-camera-bullet-on-brick-wall.jpg", alt: "Bullet security camera on a bracket at the corner of a brick building", position: "object-[55%_45%]" },
    },
    {
      slug: "box",
      name: "Box camera",
      mount: "Indoor or outdoor",
      body: "A camera body in a housing, built around a lens chosen for the view. Useful when a standard lens can’t frame what you need.",
      goodFor: ["Long hallways and driveways", "Loading docks", "Views that need a specific lens"],
      image: { src: "/images/security-camera-box-on-building-wall.jpg", alt: "Box security camera in a housing mounted on a building wall", position: "object-[45%_50%]" },
    },
    {
      slug: "ptz",
      name: "PTZ camera",
      mount: "Pan, tilt and zoom",
      body: "A camera that turns and zooms on command, so one camera can cover a large open area and follow what’s happening.",
      goodFor: ["Large lots and yards", "Warehouses", "Open shop floors"],
      image: { src: "/images/security-camera-ptz-under-canopy.jpg", alt: "PTZ dome security camera hanging from an outdoor canopy", position: "object-[60%_45%]" },
    },
  ],
  choosing: [
    {
      title: "Light",
      body: "Parking lots and back doors are often dark at night. Cameras for those spots need to see in low light, not only in daylight.",
    },
    {
      title: "Distance",
      body: "A camera that shows a face at the front door may only show a shape across a parking lot. The farther the view, the more the lens matters.",
    },
    {
      title: "Weather",
      body: "Outdoor cameras need housings made for sun, rain and dust. Indoor cameras can be smaller and less noticeable.",
    },
    {
      title: "Privacy",
      body: "Some areas, like restrooms, should never be on camera. We plan each view around what you need to see and what should stay private.",
    },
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
        "Not when they’re set up on their own network segment, which is how we install them, so video doesn’t compete with your phone calls.",
    },
    {
      question: "Can we view the cameras from a phone?",
      answer:
        "Ask us. Viewing options depend on the cameras and recorder you choose. We’ll set up access for the people who need it.",
    },
    {
      question: "What does camera support include?",
      answer:
        "Firmware updates, adding or removing who can view the cameras, and troubleshooting when a camera or recorder stops working. Support is available Mon to Fri, 8am to 5pm PT.",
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
