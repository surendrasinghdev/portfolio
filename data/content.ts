/**
 * ALL website text lives in this file.
 * Edit anything here - you never need to touch the components.
 *
 * Anything in [square brackets] is a placeholder: replace it with your real info.
 */

/* ------------------------------------------------------------------ */
/* Site / SEO                                                          */
/* ------------------------------------------------------------------ */
export const site = {
  name: "Surendra Singh",
  initials: "SS",
  role: "Web & Growth Developer",
  // Full site address (no trailing slash). Used for SEO canonical, sitemap & Open Graph.
  // The deploy script sets the right one per build (GitHub Pages / Hostinger).
  // TODO: put your Hostinger domain here once it's live.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com",
  // Google tag (Google Analytics 4). Leave empty to turn analytics off.
  googleTagId: "GTM-5D6J6ZTT",
  title: "Surendra Singh - Web & Growth Developer | Websites, SEO, Ads & Automation",
  description:
    "Hire one remote developer for your website, SEO and local ranking, Google & Meta ads, WhatsApp automation, social media and tracking. Open to full-time remote roles and freelance work.",
  locale: "en_US",
  // Location shown in schema (optional).
  location: "Delhi, India",
};

/* ------------------------------------------------------------------ */
/* Social / contact links                                              */
/* ------------------------------------------------------------------ */
export const links = {
  email: "surendrasinghdev383@gmail.com",
  // WhatsApp: country code + number, digits only (no +, spaces or dashes)
  whatsapp: "918474939531",
  whatsappMessage: "Hi Surendra, I saw your portfolio and would like to talk about working together.",
  linkedin: "https://www.linkedin.com/in/[your-handle]",
  github: "https://github.com/surendrasinghdev",
  calendly: "https://calendly.com/[your-handle]",
  resume: "/resume/surendra-singh-resume.pdf", // regenerate with: npm run resume
};

/* ------------------------------------------------------------------ */
/* Navbar (the last item is shown as the highlighted button)           */
/* ------------------------------------------------------------------ */
export const nav = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Hire me", href: "#hire" },
];

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
export const hero = {
  availability: "Open to remote full-time & freelance work",
  eyebrow: "Hi, I'm Surendra · Web & Growth Developer",
  headline: "The one technical hire",
  headlineAccent: "your business needs.",
  subtext:
    "I build your website, get it ranking on Google, run your ads and automate your follow-ups, so you don't need four different freelancers.",
  primaryCta: "Hire me",
  primaryHref: "#hire",
  secondaryCta: "View resume",
  // Scrolling strip under the buttons
  marquee: [
    "Website design & build",
    "SEO & local ranking",
    "Google & Meta ads",
    "WhatsApp automation",
    "Social media",
    "Tracking & analytics",
    "AI with Claude",
  ],
};

/* ------------------------------------------------------------------ */
/* Intro video (shown on the right side of the Hero)                   */
/* Use a horizontal (16:9) video.                                      */
/*                                                                     */
/* Option A (current): Cloudinary                                      */
/*   Upload the video to Cloudinary and paste its .mp4 link in `src`.  */
/*   Compression and the cover image are made automatically from the   */
/*   link - leave `poster` empty. When you shoot a new video, just     */
/*   replace `src` (and `duration`).                                   */
/*                                                                     */
/* Option B: a file in /public/video, e.g. src: "/video/intro.mp4"     */
/*   and poster: "/video/poster.jpg" (keep the poster under 200 KB).   */
/*                                                                     */
/* Option C: YouTube - set `youtubeId` (part after "v=" in the link).  */
/*   YouTube shows its own controls and logo, so it's off for now.     */
/*                                                                     */
/* Subtitles (optional): captions: "/video/intro.vtt"                  */
/* ------------------------------------------------------------------ */
export const video = {
  caption: "Meet me in a minute",
  speedNote: "Lighthouse 95+ on every build",
  src: "https://res.cloudinary.com/bqylneie/video/upload/v1794928476/Surendra_portfolio.mp4",
  poster: "", // empty = auto cover image from the Cloudinary video
  captions: "",
  youtubeId: "", // old YouTube video: "kp8aojxzvW8"
  label: "Intro video - Surendra Singh",
  duration: "1:10",
};

/* ------------------------------------------------------------------ */
/* Services: six parts of one system                                   */
/* `visual` picks the animated scene: website | seo | ads |            */
/* automation | social | analytics                                     */
/* ------------------------------------------------------------------ */
export const services = {
  eyebrow: "What I do",
  title: "One connected system.",
  description:
    "Your website, rankings, ads and follow-ups, built to work together by one person who knows how every piece connects.",
  items: [
    {
      visual: "website",
      name: "Website design & build",
      tagline: "Fast websites that make contacting you the obvious next step.",
      points: ["Next.js, WordPress & Shopify", "Figma to pixel-perfect code", "Speed & Core Web Vitals"],
    },
    {
      visual: "seo",
      name: "SEO & local ranking",
      tagline: "Show up first when customers search for what you do.",
      points: ["Technical & on-page SEO", "Google Business Profile & Maps", "Content and blogs that rank"],
    },
    {
      visual: "ads",
      name: "Google & Meta ads",
      tagline: "Campaigns tracked all the way to the phone call.",
      points: ["Search, display & social campaigns", "Landing pages built to convert", "Every lead tracked to its source"],
    },
    {
      visual: "automation",
      name: "Automations",
      tagline: "Instant replies and follow-ups, so no lead goes cold.",
      points: ["WhatsApp API instant replies", "Automatic follow-ups & reminders", "Claude AI for blogs & busywork"],
    },
    {
      visual: "social",
      name: "Social media management",
      tagline: "Posts that keep your business in front of customers.",
      points: ["Content calendar & scheduling", "Post design & captions", "Monthly performance check"],
    },
    {
      visual: "analytics",
      name: "Tracking & analytics",
      tagline: "See which calls, forms and sales came from where.",
      points: ["GA4 & Google Tag Manager", "Call, form & conversion tracking", "Plain-English monthly report"],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Lead journey: how the services connect                              */
/* ------------------------------------------------------------------ */
export const journey = {
  eyebrow: "How it connects",
  title: "From a Google search to a new customer.",
  description: "Follow the dot. It's one customer, and every stop is something I set up for you.",
  stops: [
    { label: "Searches on Google", service: "SEO & local" },
    { label: "Clicks your ad", service: "Google & Meta ads" },
    { label: "Lands on your website", service: "Website" },
    { label: "Gets an instant reply", service: "Automation" },
    { label: "Becomes a customer", service: "Tracked in analytics" },
  ],
};

/* ------------------------------------------------------------------ */
/* Process: the first 90 days after hiring                             */
/* ------------------------------------------------------------------ */
export const roadmap = {
  eyebrow: "How I work",
  title: "My first 90 days on your team.",
  description: "One focus at a time, done properly. Here's what happens after you hire me.",
  steps: [
    {
      when: "Month 1",
      name: "Build & fix",
      text: "Audit your website, fix speed and design, and set up tracking for every call and form.",
    },
    {
      when: "Month 2",
      name: "Get found",
      text: "SEO and Google Business Profile, so customers find you on Google Search and Maps.",
    },
    {
      when: "Month 3",
      name: "Grow",
      text: "Launch Google and Meta ads, and automate instant replies and follow-ups on WhatsApp.",
    },
    {
      when: "Every month",
      name: "Report & improve",
      text: "A short plain-English report: visitors, calls, leads, and what changes next.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Work / projects                                                     */
/* Screenshots live in /public/work as WebP (1200px wide, ~35 KB).     */
/* ------------------------------------------------------------------ */
export const work = {
  eyebrow: "Selected work",
  title: "Recent projects.",
  description: "A few builds, what was wrong, and what changed after.",
  projects: [
    {
      name: "Wishtml",
      image: "/work/wishtml-marketing-agency-website-nextjs.webp",
      imageAlt:
        "Wishtml marketing agency website homepage with the headline 'Customers are searching. Let them find you.' and cards for local SEO, restaurant websites and SEO reports",
      tags: ["Next.js", "WordPress to Next.js", "Website redesign"],
      problem: "The old WordPress site was slow, and its design didn't show the quality of the agency's work.",
      solution: "Redesigned the site and rebuilt it from scratch in Next.js, with clean, lightweight code and SEO-ready pages.",
      result: "A modern, much faster website that presents the agency's website, SEO and ads services properly.",
      liveUrl: "https://wishtml.com/",
    },
    {
      name: "Vincenzo Capuano",
      image: "/work/vincenzo-capuano-pizza-restaurant-website-react.webp",
      imageAlt:
        "Vincenzo Capuano pizzeria website hero with a video of the 2022 World Pizza Champion, Zomato, Swiggy and Book a Table buttons",
      tags: ["React", "Wix to React", "SEO"],
      problem: "The site was built on Wix: slow, and the design didn't match a world pizza champion's brand.",
      solution: "Designed a new site in React with a video hero, table booking and Zomato/Swiggy ordering, and handled the SEO.",
      result: "A fast, premium site that fits the brand, with a 100/100 Lighthouse SEO score.",
      liveUrl: "https://vincenzocapuano.in/",
    },
    {
      name: "itDeal SG",
      image: "/work/itdealsg-flash-deals-ecommerce-woocommerce.webp",
      imageAlt:
        "itDeal SG electronics store with product search, category menu, today's flash deals with a countdown timer and discounted products, and weekly bestsellers",
      tags: ["WooCommerce", "Custom theme", "Custom plugins", "B2B"],
      problem: "The store had to serve both shoppers and business buyers on one platform, without getting slow.",
      solution: "Built a custom WordPress theme and custom plugins, including smart product search and a custom checkout flow, plus a B2B 'For Business' section.",
      result: "One fast platform for retail and B2B orders, with a 100/100 Lighthouse accessibility score.",
      liveUrl: "https://itdealsg.com/",
    },
  ],
  labels: {
    problem: "Problem",
    solution: "What I did",
    result: "Result",
    live: "View live site",
  },
};

/* ------------------------------------------------------------------ */
/* Proof: screenshots and numbers for ads, SEO, automation, etc.       */
/* Leave `image` empty to show a placeholder box.                      */
/* When you have a screenshot: put it in /public/proof as WebP and     */
/* set image: "/proof/your-file.webp", then fill title and result.     */
/* ------------------------------------------------------------------ */
export const proof = {
  // Set to true to show this section on the site (add real results first).
  show: false,
  eyebrow: "Results",
  title: "Proof, not promises.",
  description: "Real screenshots and numbers from campaigns, rankings, automations and dashboards I've worked on.",
  placeholderNote: "Screenshot coming soon",
  items: [
    {
      service: "Google & Meta ads",
      title: "[Campaign or client name]",
      result: "[Result: e.g. X leads at $Y per lead in Z weeks]",
      image: "",
      imageAlt: "",
      hint: "Screenshot of Google Ads or Meta Ads results",
    },
    {
      service: "SEO & local ranking",
      title: "[Business name]",
      result: "[Result: e.g. Top 3 on Google Maps for 'keyword']",
      image: "",
      imageAlt: "",
      hint: "Screenshot of Search Console or a Maps ranking",
    },
    {
      service: "WhatsApp automation",
      title: "[Automation name]",
      result: "[Result: e.g. Every lead answered in under 1 minute, 24/7]",
      image: "",
      imageAlt: "",
      hint: "Screenshot of the WhatsApp auto-reply or the flow",
    },
    {
      service: "Tracking & analytics",
      title: "[Client or dashboard name]",
      result: "[Result: e.g. Every call and form tracked to its source]",
      image: "",
      imageAlt: "",
      hint: "Screenshot of a GA4 or call-tracking dashboard",
    },
    {
      service: "Social media",
      title: "[Page or brand name]",
      result: "[Result: e.g. Reach or followers up X% in Y months]",
      image: "",
      imageAlt: "",
      hint: "Screenshot of a page you manage",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */
export const about = {
  eyebrow: "About",
  title: "Developer brain, marketer’s eye.",
  intro: [
    "I’m Surendra, a web & growth developer. I build websites with Next.js, WordPress and Shopify, and then make them earn: SEO, ads, automation and tracking.",
    "Most businesses hire one person for the website, another for SEO and a third for ads, and nothing connects. I handle all of it, one focus at a time, with AI tools like Claude helping me deliver faster.",
    "I’m based in Delhi, India, and work remotely with clients abroad. Outside work I enjoy playing games and spending time with my dog, and right now I’m learning agentic AI and video editing with Claude.",
  ],
  // `value` is the number that counts up; `suffix` is added after it.
  stats: [
    { value: 4, suffix: "+", label: "Years of experience" },
    { value: 130, suffix: "+", label: "Websites delivered" },
    { value: 20, suffix: "+", label: "Happy clients" },
  ],
};

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */
export const experience = {
  eyebrow: "Experience",
  title: "Where I’ve been working.",
  items: [
    {
      period: "Present",
      role: "Web Developer",
      company: "Digityza",
      location: "Toronto, Canada · Remote",
      points: [
        "WordPress, Next.js and Shopify websites for healthcare and service businesses",
        "Lightweight custom themes and plugins, and Claude AI automation for blogs and repetitive tasks",
        "Speed, SEO, hosting and deployment. Won the company's Best Website Design Award",
      ],
    },
    {
      period: "Sep 2022 - Dec 2025",
      role: "Web Developer",
      company: "Webdrop",
      location: "Calgary, Canada · Remote",
      points: [
        "WordPress and WooCommerce websites for businesses across many industries",
        "Custom themes and plugins, Figma to responsive builds, payment integrations",
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Ways to hire (no prices - every option leads to a conversation)     */
/* `message` is pre-filled in WhatsApp when someone taps the button.   */
/* ------------------------------------------------------------------ */
export const hire = {
  eyebrow: "Ways to hire me",
  title: "Hire me the way that suits you.",
  description:
    "No packages or price lists. Tell me what your business needs and we'll agree on what works. Fully remote, with flexible hours for US, UK and Australian time zones.",
  options: [
    {
      name: "Full-time remote",
      badge: "Preferred",
      for: "For businesses that want their own web & growth person.",
      points: [
        "Joins your team like any employee",
        "Website, SEO, ads, automation and reporting",
        "One owner for your whole online growth",
      ],
      cta: "Discuss a full-time role",
      message: "Hi Surendra, I'd like to discuss a full-time remote role with you.",
    },
    {
      name: "Monthly / part-time",
      badge: "",
      for: "For businesses that need steady help, not a full-time hire.",
      points: ["A set number of hours every month", "Pick the services you need", "Monthly report on results"],
      cta: "Discuss monthly work",
      message: "Hi Surendra, I'd like to discuss monthly or part-time work with you.",
    },
    {
      name: "One project",
      badge: "",
      for: "For one clear job with a start and an end.",
      points: ["A new website or a redesign", "SEO or Google Business Profile setup", "An automation or tracking setup"],
      cta: "Discuss a project",
      message: "Hi Surendra, I have a project I'd like to discuss with you.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* FAQ (also added to Google as FAQ structured data)                   */
/* ------------------------------------------------------------------ */
export const faq = {
  eyebrow: "FAQ",
  title: "Questions people ask.",
  items: [
    {
      q: "What exactly can you handle?",
      a: "Your website (design and build), SEO and Google Business Profile, Google and Meta ads, WhatsApp automations, social media and tracking. It works as one system, so every part supports the others.",
    },
    {
      q: "Do you work full-time or freelance?",
      a: "Both, and always remotely. I'm open to full-time remote roles, monthly part-time work, or a single project.",
    },
    {
      q: "Can you work with my existing website?",
      a: "Yes. I can improve, speed up and redesign what you already have on WordPress, Shopify or a custom build, or rebuild it in Next.js if that makes more sense.",
    },
    {
      q: "Which time zones do you work with?",
      a: "I work with clients in the US, Canada, the UK and Australia, and keep flexible hours so we overlap for calls and quick replies.",
    },
    {
      q: "How do you use AI?",
      a: "I use Claude to speed up writing, research, blog content and repetitive tasks, and the WhatsApp API for instant replies. You get faster delivery and lower costs, and I still check everything myself.",
    },
    {
      q: "How do we get started?",
      a: "Send me a message on WhatsApp or email, or book a call. Tell me about your business and goals, and I'll come back with a clear plan.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */
export const contact = {
  eyebrow: "Contact",
  title: "Let’s grow your business.",
  text: "Hiring a remote web & growth developer, or need someone to handle your website, SEO and ads? Message me on WhatsApp, send an email or book a quick call.",
  whatsappCta: "WhatsApp me",
  emailCta: "Email me",
  callCta: "Book a call",
};

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */
export const footer = {
  tagline: "Websites, SEO, ads & automation. One remote hire.",
};
