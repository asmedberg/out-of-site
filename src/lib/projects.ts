export const projects = [
  {
    id: 1,
    title: "AV Rental Services",
    slug: "av-rental-services",
    category: "freelance",
    tags: ["Next.js", "Sanity.io", "CSS", "Netlify"],
    thumbnail: "https://ik.imagekit.io/dn26es5ww5/avrs-website-hero.png",
    description: "Update and modernize AV Rental Service's Website",
    role: "Developer",
    challenge:
      "Redesigned the AV Rental Services site with a fresh look and a custom Sanity.io CMS, giving the client control over SEO, content, and files to share.",
    url: "https://avrentalservices.com",
    github: "https://github.com/forgoodandco/avrentalservices_2026",
    isPrivate: false
  },
  {
    id: 2,
    title: "Pixel Drift",
    slug: "pixel-drift",
    category: "freelance",
    tags: ["Next.js", "Socket.IO", "TouchDesigner", "Docker", "nginx"],
    thumbnail: "https://ik.imagekit.io/dn26es5ww5/wlf-still.jpg",
    video: "https://ik.imagekit.io/dn26es5ww5/wlf-2026-resize.webm",
    description: "Real-time interactive installation for Portland Winter Lights Festival 2026",
    role: "Developer",
    challenge:
      "Built a full-stack interactive experience for a live event featuring two audience-facing interfaces: an objects interaction screen and a real-time AI queue system with a multi-step user flow. The app communicated with TouchDesigner for backend visual processing via Socket.IO, with geographic access control enforced through nginx GeoIP and geolocation APIs. Deployed on DigitalOcean using Docker and nginx with SSL.",
    // url: "https://pdxwlf.forgoodandco.com",
    isPrivate: false
  },
  {
    id: 3,
    title: "Agency Site Rebuild",
    slug: "for-good-and-co",
    category: "client",
    tags: ["Next.js", "Sanity.io", "CSS", "Figma"],
    thumbnail: "https://ik.imagekit.io/dn26es5ww5/fgco-screenshot.png?updatedAt=1759792486136",
    description: "Complete agency site redesign and build",
    role: "Developer",
    challenge: "Create a site with a CMS to allow portfolio projects to be added and edited by agency staff.",
    url: "https://forgoodandco.com",
    isPrivate: true
  },
  {
    id: 4,
    title: "Mix Hunter",
    slug: "mix-hunter",
    category: "client",
    tags: ["TouchDesigner", "Python", "Audio Reactive", "OSC", "Installation"],
    thumbnail: "/mixhunter-start-screen.jpg",
    video: "https://ik.imagekit.io/dn26es5ww5/mix-hunter-play-resize.webm",
    description: "A game to demostrate capabilities",
    role: "Creative Technologist",
    challenge: "Create an interactive and immersive experience to demostrate agency capabilities."
  },
  {
    id: 5,
    title: "Documentary Release",
    slug: "waymakers",
    category: "client",
    tags: ["Next.js", "TailwindCSS", "Figma"],
    thumbnail: "https://ik.imagekit.io/dn26es5ww5/waymakers-hero.jpeg",
    description: "Promotion site for film release",
    role: "Developer",
    challenge:
      "Create a site to promote the release of a new documentary film. Provides event information and links to the film and trailer. Includes quotes from the featured players.",
    url: "https://waymakersthemovie.com",
    isPrivate: true
  },
  {
    id: 6,
    title: "Event Promotion",
    slug: "kp-nw-events",
    category: "client",
    tags: ["Next.js", "CSS", "Figma"],
    thumbnail: "https://ik.imagekit.io/dn26es5ww5/kpnwevents/kpnwevents-hero.jpeg",
    description: "A site for summer events",
    role: "Developer",
    challenge:
      "Create a site to promote a summer event series. Provide information for each summer event and link to additional promotional materials and resources.",
    url: "https://kpnwevents.com",
    isPrivate: true
  },
  {
    id: 7,
    title: "Live Playout",
    slug: "riverhead-books",
    category: "client",
    tags: ["Next.js", "TailwindCSS", "Live Interaction", "Gamification"],
    thumbnail: "https://ik.imagekit.io/dn26es5ww5/riverheadbooks/riverhead-books-home.png",
    description: "Live playout of a variety show",
    role: "Developer",
    challenge:
      "A live playout site where viewers can chat and interact during the show. Includes a cheeky game relative to the event for visitors to play, as well as a page for past variety shows.",
    url: "https://riverheadbooksvarietyshow.com",
    isPrivate: true
  },
  {
    id: 7,
    title: "Chad Smith Creative",
    slug: "chad-smith-creative",
    category: "freelance",
    tags: ["Next.js", "Sanity.io", "CSS", "Vercel"],
    thumbnail: "https://ik.imagekit.io/dn26es5ww5/chad-smith-creative-thumbnail.png",
    description: "Create a custom professional portfolio site",
    role: "Developer",
    challenge: "Build a site to showcase professional work that allows the client to add and update their own content.",
    url: "https://chadsmithcreative.com",
    isPrivate: true
  }
];

export function getProjectBySlug(slug: string) {
  return projects.find(p => p.slug === slug) ?? null;
}
