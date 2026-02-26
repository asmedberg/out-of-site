export const projects = [
  {
    id: 1,
    title: "Pixel Drift",
    category: "freelance",
    tags: ["Next.js", "Socket.IO", "TouchDesigner", "Docker", "nginx"],
    thumbnail: "https://ik.imagekit.io/dn26es5ww5/wlf-still.jpg",
    video: "https://ik.imagekit.io/dn26es5ww5/wlf-2026.mp4",
    description: "Real-time interactive installation for Portland Winter Lights Festival 2026",
    role: "Developer",
    challenge:
      "Built a full-stack interactive experience for a live event featuring two audience-facing interfaces: an objects interaction screen and a real-time AI queue system with a multi-step user flow. The app communicated with TouchDesigner for backend visual processing via Socket.IO, with geographic access control enforced through nginx GeoIP and geolocation APIs. Deployed on DigitalOcean using Docker and nginx with SSL.",
    url: "https://pdxwlf.forgoodandco.com",
    isPrivate: false
  },
  {
    id: 2,
    title: "Agency Site Rebuild",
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
    id: 3,
    title: "Mix Hunter",
    category: "client",
    tags: ["TouchDesigner", "Python", "Audio Reactive", "OSC", "Installation"],
    thumbnail: "/mixhunter-start-screen.jpg",
    video: "https://ik.imagekit.io/dn26es5ww5/mix-hunter-game-play.mov/ik-video.mp4",
    description: "A game to demostrate capabilities",
    role: "Creative Technologist",
    challenge: "Create an interactive and immersive experience to demostrate agency capabilities."
  },
  {
    id: 4,
    title: "Documentary Release",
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
    id: 5,
    title: "Event Promotion",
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
    id: 6,
    title: "Live Playout",
    category: "client",
    tags: ["Next.js", "TailwindCSS", "Live Interaction", "Gamification"],
    thumbnail: "https://ik.imagekit.io/dn26es5ww5/riverheadbooks/riverhead-books-home.png",
    description: "Live playout of a variety show",
    role: "Developer",
    challenge:
      "A live playout site where viewers can chat and interact during the show. Includes a cheeky game relative to the event for visitors to play, as well as a page for past variety shows.",
    url: "https://riverheadbooksvarietyshow.com",
    isPrivate: true
  }
];
