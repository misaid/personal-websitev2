export interface Project {
  image?: string;
  /** Thumbnail used in dark mode, when it differs from `image`. */
  imageDark?: string;
  /** Show the thumbnail whole instead of cropping it to fill (artwork on a transparent background). */
  imageContain?: boolean;
  languages: string[];
  name: string;
  description: string;
  source?: string;
  live?: string;
  featured?: boolean;
  highlights?: string[];
  /** Extra screenshots shown in the project's detail carousel. */
  images?: ProjectImage[];
}

export interface ProjectImage {
  src: string;
  /** Dark-mode variant of `src`. */
  srcDark?: string;
  /** Artwork with its own transparent backdrop: no border around it. */
  bare?: boolean;
  width: number;
  height: number;
  alt: string;
}

export const projects: Project[] = [
  {
    image: "/projects/job-hunt/00-hero-light.webp",
    imageDark: "/projects/job-hunt/00-hero-dark.webp",
    imageContain: true,
    languages: [
      "TypeScript",
      "Node.js",
      "MCP",
      "React",
      "Tailwind",
      "SQLite",
      "Playwright",
    ],
    name: "Job Hunt",
    description:
      "A Claude Code plugin that searches jobs, scores them against your profile, tailors your resume, fills applications up to the review page, and drafts outreach for your approval.",
    images: [
      {
        src: "/projects/job-hunt/00-hero-light.webp",
        srcDark: "/projects/job-hunt/00-hero-dark.webp",
        bare: true,
        width: 1800,
        height: 1231,
        alt: "Job Hunt dashboard on desktop showing the Board, with a phone in front showing the Chat page answering which certifications and languages to learn",
      },
      {
        src: "/projects/job-hunt/01-board.webp",
        width: 1800,
        height: 926,
        alt: "Job Hunt Board with applications in columns from Campaign started to Offer, each card showing a fit score and the next move",
      },
      {
        src: "/projects/job-hunt/02-outreach.webp",
        width: 1800,
        height: 926,
        alt: "Job Hunt Outreach tab with the queue of replies and an open thread with a draft waiting for approval",
      },
      {
        src: "/projects/job-hunt/03-campaigns.webp",
        width: 1800,
        height: 926,
        alt: "Job Hunt Campaigns tab with one card per company showing targets, contacted, accepted and replied counts",
      },
      {
        src: "/projects/job-hunt/04-insights.webp",
        width: 1800,
        height: 926,
        alt: "Job Hunt Insights tab with accept and reply rates and a send-time heatmap",
      },
      {
        src: "/projects/job-hunt/05-people.webp",
        width: 1800,
        height: 847,
        alt: "Job Hunt People tab with a searchable table of contacts, their status and a fit score",
      },
      {
        src: "/projects/job-hunt/06-board-dark.webp",
        width: 1800,
        height: 926,
        alt: "Job Hunt Board in dark mode",
      },
      {
        src: "/projects/job-hunt/07-outreach-phone.webp",
        width: 600,
        height: 1231,
        alt: "Job Hunt Outreach tab at phone width",
      },
    ],
    highlights: [
      "Plugin, MCP server and local React dashboard, all TypeScript on Node 22, with data in a SQLite file on your machine.",
      "A human gate on every send: drafts stay drafts until approved, and the approval is bound to the exact text.",
      "Hard daily and weekly caps enforced in the tools, not the prompt, and over 3,600 vitest tests with CI on every PR.",
    ],
    source: "https://github.com/misaid/Job-Hunt",
    featured: true,
  },
  {
    image: "/projects/gmk87/01-lighting-rainbow.webp",
    languages: [
      "Rust",
      "Tauri v2",
      "React",
      "TypeScript",
      "Tailwind",
      "WebGL2",
    ],
    name: "GMK87 Configurator",
    description:
      "An open-source desktop app and CLI for the ZUOYA GMK87 mechanical keyboard. It sets the 240×135 display image or GIF, RGB lighting and clock over USB HID, with no vendor software.",
    images: [
      {
        src: "/projects/gmk87/01-lighting-rainbow.webp",
        width: 1800,
        height: 1125,
        alt: "GMK87 Configurator lighting tab previewing a rainbow effect across the keyboard",
      },
      {
        src: "/projects/gmk87/02-lighting-steady-glow.webp",
        width: 1800,
        height: 1125,
        alt: "Lighting tab with a steady glow effect selected",
      },
      {
        src: "/projects/gmk87/03-lighting-draft-mode.webp",
        width: 1800,
        height: 1125,
        alt: "Lighting tab in draft mode with unsaved changes",
      },
      {
        src: "/projects/gmk87/04-light-bar-editor.webp",
        width: 1800,
        height: 1125,
        alt: "Light bar editor for the keyboard's side lighting",
      },
      {
        src: "/projects/gmk87/05-display-slots.webp",
        width: 1800,
        height: 1325,
        alt: "Display slots tab for the keyboard's 240x135 screen",
      },
      {
        src: "/projects/gmk87/06-profiles.webp",
        width: 1800,
        height: 1125,
        alt: "Profiles tab for saving and switching keyboard configurations",
      },
      {
        src: "/projects/gmk87/07-device.webp",
        width: 1800,
        height: 1125,
        alt: "Device tab showing connection and keyboard details",
      },
      {
        src: "/projects/gmk87/10-lighting-compact.webp",
        width: 1800,
        height: 1260,
        alt: "Lighting tab in the compact layout",
      },
    ],
    highlights: [
      "Reverse-engineered the keyboard's USB HID protocol from packet captures and documented it, including corrections to earlier community notes.",
      "Rust workspace of 4 crates: a pure protocol codec, device layer, Tauri-free application layer, and React UI. The app layer is tested against a mock transport.",
      "Handles a write-only device with draft mode, undo/redo and revert, and enforces write rules drawn from a real interrupted-upload incident.",
      "Real-time per-key lighting preview in a shared WebGL2 shader with a CPU fallback. Runs on Linux, macOS and Windows.",
      "213 front-end tests (vitest), Rust unit tests, clippy with warnings denied, and CI on Linux and Windows.",
    ],
    source: "https://github.com/misaid/gmk87-tauri-app",
    featured: true,
  },
  {
    image: "/projects/hypr-seam/06-before-after.webp",
    languages: ["C++", "Hyprland", "Meson", "Ninja"],
    name: "hypr-seam",
    description:
      "A Hyprland plugin that flattens the corners where tiled windows meet, with per-corner and per-app rounding rules. Detects adjacent windows with a configurable tolerance for gap spacing.",
    images: [
      {
        src: "/projects/hypr-seam/06-before-after.webp",
        width: 1600,
        height: 900,
        alt: "hypr-seam before and after: seam = false on the left, seam = true on the right",
      },
      {
        src: "/projects/hypr-seam/01-seam-on.webp",
        width: 1600,
        height: 900,
        alt: "Tiled windows with the seam effect on, corners flattened where windows meet",
      },
      {
        src: "/projects/hypr-seam/02-seam-off.webp",
        width: 1600,
        height: 900,
        alt: "The same layout with the seam effect off, native rounded corners at every junction",
      },
      {
        src: "/projects/hypr-seam/03-seam-junction-detail.webp",
        width: 1440,
        height: 960,
        alt: "Close-up of a window junction with the seam on",
      },
      {
        src: "/projects/hypr-seam/04-seam-off-junction-detail.webp",
        width: 1440,
        height: 960,
        alt: "Close-up of the same junction with the seam off",
      },
      {
        src: "/projects/hypr-seam/05-per-corner-rounding.webp",
        width: 1600,
        height: 900,
        alt: "Per-corner rounding on tiled windows",
      },
      {
        src: "/projects/hypr-seam/07-config-card.webp",
        width: 1600,
        height: 900,
        alt: "hypr-seam Lua configuration with per-app and per-workspace rules",
      },
    ],
    highlights: [
      "Hooks an internal Hyprland function to replace native corner rendering with a custom seam effect.",
      "Per-corner and per-app rounding rules, plus a configurable tolerance for detecting adjacent windows across gaps.",
      "Installable through hyprpm, built with Meson and Ninja.",
    ],
    source: "https://github.com/misaid/hypr-seam",
    featured: true,
  },
  {
    image: "/projects/homi/cover.webp",
    languages: [
      "Expo",
      "React Native",
      "React Query",
      "Clerk",
      "Rails",
      "PostgreSQL",
      "Redis",
      "Supabase Storage",
    ],
    name: "Homi",
    description:
      "A lightweight, mobile-first property management app for independent landlords and small teams to manage units, tenants, rent, payments, maintenance, and photos.",
    images: [
      {
        src: "/projects/homi/home.webp",
        width: 600,
        height: 1333,
        alt: "Homi home dashboard",
      },
      {
        src: "/projects/homi/rent.webp",
        width: 600,
        height: 1333,
        alt: "Homi rent schedule",
      },
      {
        src: "/projects/homi/tenants.webp",
        width: 600,
        height: 1333,
        alt: "Homi tenants list",
      },
      {
        src: "/projects/homi/tenant-detail.webp",
        width: 600,
        height: 1333,
        alt: "Homi tenant detail",
      },
      {
        src: "/projects/homi/units.webp",
        width: 600,
        height: 1333,
        alt: "Homi units list",
      },
      {
        src: "/projects/homi/unit-detail.webp",
        width: 600,
        height: 1333,
        alt: "Homi unit detail",
      },
      {
        src: "/projects/homi/issue-detail.webp",
        width: 600,
        height: 1333,
        alt: "Homi maintenance issue detail",
      },
      {
        src: "/projects/homi/new-issue.webp",
        width: 600,
        height: 1333,
        alt: "Homi new maintenance issue form",
      },
      {
        src: "/projects/homi/notifications.webp",
        width: 600,
        height: 1333,
        alt: "Homi notifications",
      },
      {
        src: "/projects/homi/settings.webp",
        width: 600,
        height: 1333,
        alt: "Homi settings",
      },
    ],
    highlights: [
      "React Native (Expo) app backed by a Ruby on Rails API, with Clerk JWT auth and per-organization scoping.",
      "Rent schedules with due and paid tracking, maintenance issue logging, and unit photos stored in Supabase Storage.",
      "Expo push notifications for rent reminders and maintenance alerts on iOS and Android.",
      "Typed form validation with Zod and react-hook-form; Redis, Cloudflare and Docker in the stack.",
    ],
    source: "https://github.com/misaid/homi",
    featured: true,
  },
  {
    image:
      "https://moprojects.s3.us-east-2.amazonaws.com/portfolio/msb_feed.png",
    languages: [
      "Python",
      "Django",
      "PostgreSQL",
      "HTML/CSS",
      "JavaScript",
      "Docker",
    ],
    name: "Social Distribution",
    description:
      "A full-stack, federated social web application inspired by Mastodon, built as closed-source university coursework.",
  },
  {
    image:
      "https://moprojects.s3.us-east-2.amazonaws.com/portfolio/twitter2.png",
    languages: ["Python", "SQLite"],
    name: "Twitter CLI",
    description:
      "A command-line social network clone with posting, following, feeds, and tweet discovery, built as closed-source university coursework.",
  },
  {
    image:
      "https://moprojects.s3.us-east-2.amazonaws.com/portfolio/genshop.png",
    languages: [
      "MongoDB",
      "React.js",
      "Express.js",
      "Node.js",
      "AWS",
      "Stripe",
    ],
    name: "GenShop",
    description:
      "A full-stack e-commerce platform with secure authentication, Stripe payments, and AI-assisted product generation.",
    images: [
      {
        src: "/projects/genshop/genshop.webp",
        width: 1024,
        height: 576,
        alt: "GenShop storefront home page",
      },
      {
        src: "/projects/genshop/demo.webp",
        width: 1894,
        height: 1020,
        alt: "GenShop product browsing and checkout demo",
      },
    ],
    highlights: [
      "Search, filter, cart and Stripe checkout, plus AI-generated products reviewed by an admin before listing.",
      "Passwords hashed with bcrypt and salt; JWT-based authentication.",
      "Sharp image pipeline reached 44.73x compression, with optimized assets served from AWS S3.",
    ],
    source: "https://github.com/misaid/genshop",
    live: "https://shop.msaid.dev/",
  },
  {
    image: "https://moprojects.s3.us-east-2.amazonaws.com/portfolio/holos.png",
    languages: ["Java", "XML", "Firebase", "Jest", "Figma"],
    name: "Holos",
    description:
      "An Android event-management app with real-time notifications, authentication, and QR-code check-in.",
    highlights: [
      "Real-time notifications and authentication on Firebase.",
      "QR-code check-in for event attendees.",
      "Tested with Jest, with the UI designed in Figma.",
    ],
    source: "https://github.com/CMPUT301W24T57/holos-Project",
  },
  {
    image:
      "https://moprojects.s3.us-east-2.amazonaws.com/portfolio/rankanything.png",
    languages: ["MongoDB", "React.js", "Express.js", "Node.js"],
    name: "Rank Anything",
    description:
      "A full-stack application for creating, sharing, and voting on dynamically generated lists.",
    highlights: [
      "Users create rooms with their own item lists and join rooms by name or from a list.",
      "Rankings are computed from the sum of every member's ranking.",
      "bcrypt-hashed passwords and JWT authentication.",
    ],
    source: "https://github.com/misaid/rank-anything",
    live: "https://rank.msaid.dev/",
  },
  {
    image: "https://moprojects.s3.us-east-2.amazonaws.com/portfolio/v1.png",
    languages: ["HTML/CSS", "JavaScript", "PHP", "nginx"],
    name: "Portfolio Website (v1)",
    description:
      "The earlier static version of this portfolio, with responsive design and interactive elements.",
    source: "https://github.com/misaid/Personal-Website",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
