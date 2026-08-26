import { Linkedin, MessageCircle } from "lucide-react";

// Design tokens — lifted from the original Stitch export.
export const THEME = {
  background: "#f7f9fc",
  surfaceLowest: "#ffffff",
  surfaceLow: "#f2f4f7",
  surface: "#eceef1",
  surfaceHigh: "#e6e8eb",
  onSurface: "#191c1e",
  onSurfaceVariant: "#414755",
  outlineVariant: "#c1c6d7",
  primary: "#0057c2",
  primaryContainer: "#006ef2",
  navy: "#0a1c35",
  secondaryContainer: "#cdddff",
  error: "#ba1a1a",
  errorContainer: "#ffdad6",
  onErrorContainer: "#93000a",
};

export const FONT_STACK =
  "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

export const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export const PROJECTS = [
  {
    id: "flavorcrest",
    category: "Brand Strategy / Digital Marketing",
    title: "FlavorCrest Catering",
    description:
      "Comprehensive brand repositioning and digital marketing strategy to elevate a local catering service to a premium market.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAqUk8KE5oI-GS8bx-Jt831FnjUkhv-X-QhtHPJFxGNAmPCOAkKRBBkXUYomne2l9Ys7pa8ACr6ZB5nQ9aIbDe2jZmoobd86udFR1bqm13PTZeD7ROCZl_H1f9hY9ODuSOj0Vdb3MaAeuvUQOY7n6K9_tDrC5Wmdb5g-YVbnS-wfw9QFmMdTiQZR0mACGp_Pm-Qzi1M_jqfP-9yJLlwryfgCIZnv3iWTVQajV1Nyw1R1WzJ0BJAWUvhSw",
    role: "Lead Digital Strategist",
    timeline: "12 Weeks",
    tools: ["Figma", "Google Analytics", "Semrush", "HubSpot"],
    overview:
      "FlavorCrest needed a digital presence that matched the quality of their culinary offerings. The challenge was to pivot from a traditional, local-only perception to a premium, scalable catering brand capable of attracting corporate clients while retaining their core audience.",
    strategy:
      "We initiated a full brand audit, followed by a targeted digital strategy. This included redefining their visual identity, overhauling their website for conversion optimization, and launching a targeted content marketing campaign highlighting \u2018The Art of Culinary Solutions\u2019.",
    outcome:
      "A 45% increase in inbound corporate inquiries within the first quarter post-launch, alongside a significant boost in social engagement metrics and brand sentiment.",
  },
  {
    id: "goldencrust",
    category: "Branding / Social Media",
    title: "Golden Crust Bakery",
    description:
      "A vibrant social media and branding overhaul that increased local engagement and foot traffic.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDIgofU8UfpfdjzHfoUcEFRvkxQlI2zJhTOxLndwPj-q6XOkbypm5XVIT2tAEvqsYn9qCoiNmJGlKHpEY2CIDWykguhz7Zy_g_cIc_2toAO6JSS1-r0IxDVeTRzZR5tURgInBmcbhDB9ONzqlX9U7btF9M5N1i6p61UduSORcmItmeoLORZEiZJK9hOyc4tgYGaxTd7TiWLsDwJd1qDI2GfV4W9ZBzArRaFJCBSNrvF2rzTN2nw1wD6Zw",
    role: "Brand & Social Lead",
    timeline: "8 Weeks",
    tools: ["Canva", "Meta Business Suite", "Later", "Google Analytics"],
    overview:
      "Golden Crust had loyal foot traffic but almost no digital footprint, leaving growth capped by physical visibility alone.",
    strategy:
      "Rebuilt the visual identity around warm, tactile photography and rolled out a consistent posting cadence across Instagram and Facebook, paired with a local geo-targeted ad push.",
    outcome:
      "Local engagement more than doubled and in-store mentions of social content became a regular occurrence at the counter.",
  },
  {
    id: "dairibord",
    category: "Social Media Marketing",
    title: "Dairibord Campaign",
    description:
      "A high-impact, multi-platform social media campaign driving brand awareness and product launches.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCbN1_NUUYGk-OkmcBjVPnUNedu2TsCNzsOTHZnOdxKVn8t30rzPRUcnDhctO3Jlch2HMhHWgS62CMPXl8qB6YmGGQJvXlNHTU5dKRsgCaGc3PdXJvMXAiVCC6NGl7JcySKXsZnLwNQy-Fws8e6RwE6ZDEpMG7gIcaHeEiKKU8TM2quqUmfqzDmuZVIKfq48CSQi3IKaoUWlGDwf0SApAnpZbielVqd9xuXV82sGPMa56k4AeNGBH0zgg",
    role: "Campaign Strategist",
    timeline: "10 Weeks",
    tools: ["Sprout Social", "Adobe Premiere", "Meta Ads Manager"],
    overview:
      "A national product launch needed a coordinated push across channels with very different audiences and content expectations.",
    strategy:
      "Designed a content matrix that adapted a single core narrative into platform-native formats, backed by a phased paid media rollout.",
    outcome:
      "Launch week reach exceeded target by 3x, with sustained engagement through the following month.",
  },
  {
    id: "truworths",
    category: "SEO / Content Marketing",
    title: "Truworths SEO Strategy",
    description:
      "Data-driven content architecture and SEO optimization to capture high-intent organic traffic.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC5EYIkRq1vxgVeerqRSv3BtY4RrKGcn6w-pQWugMdjp0AWuW5JI9NIX8RDR8rLULISlwmxSfMn3GTgYzxsLfikywhXDBHWjtmYokLCQoMvvnQIFaAvILN-VY-B8Ty0CHFvw0KojML2RopRye_1xRWJYPtIJPI0WxK2-iAAcyDsXe_riHdDsC_mgiuh2EXp1g5AYXrgFaYdw9U8DUDXnYSguhZu0aaAq61b_7sIlJ16CPuRL7aHE18gfA",
    role: "SEO Lead",
    timeline: "16 Weeks",
    tools: ["Semrush", "Screaming Frog", "Google Search Console"],
    overview:
      "Organic traffic was flat despite strong product-market fit, largely due to a fragmented content structure with no topical authority.",
    strategy:
      "Rebuilt the site's information architecture around topic clusters, consolidated overlapping pages, and shipped a prioritized content calendar targeting high-intent queries.",
    outcome:
      "Organic sessions grew steadily quarter over quarter, with several priority terms reaching page-one rankings.",
  },
  {
    id: "glowup",
    category: "UX / Digital Product",
    title: "GlowUp",
    description:
      "End-to-end UX design and digital product strategy for a lifestyle application.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBHy5YPLVYC87VtUaZiMLn1Pqlk-mLYHrEWJssxuUvbmi3v0mU5JyqF7H33A4fx2aOtUdWH4ESH49DR6i4wqPaKmbNWNvil9EpH9R01ZJ55u4ZH_K3VdOkc1FDxnFt6_SoVpAL6XSvzyy1oeBwpQCDGiqwSxvAGnkinjbUzE0zZOYWu_n3X_oa89ozMC6vEK64REIvc0EkgYVVcCAXTMZDrMoLhfliSJC0xdjB4EZom-66413DWWVGMZg",
    role: "UX Strategist",
    timeline: "14 Weeks",
    tools: ["Figma", "Maze", "Notion"],
    overview:
      "An early-stage wellness app needed a coherent product strategy before its next funding round.",
    strategy:
      "Ran user interviews and usability testing to prioritize a lean feature set, then designed the core flows around habit-forming, low-friction interactions.",
    outcome:
      "Prototype testing showed a marked improvement in task completion and time-to-first-value ahead of the app's public beta.",
  },
  {
    id: "springbok",
    category: "Web Design / Digital Experience",
    title: "Springbok Preschool",
    description:
      "A comprehensive website redesign focused on user experience, accessibility, and lead generation.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA811lfRTK5h5HRCefSdLGBOtMGDftrwKZEEu-1xx-8MipRVoEGLRs3be9y-wB0NLk-ScxiXyQCbZzRGqeYbODTF3_niXkQCti9NWORNOAMAbNhFvE100yJZT9HdGrPJvrIzENhRh4DxhFFkN3nwTh3RocTvhgM0s3VmnWC376pnyiNb_kB0QbM9gvjt8DCsF5oAfbnSftaQGvfsztvJksXrGp1UGzeBR6KFLCH_U_xZXzmpMB9iPnV8w",
    role: "Web Design Lead",
    timeline: "6 Weeks",
    tools: ["Webflow", "Figma", "Google Lighthouse"],
    overview:
      "The existing site was slow, hard to navigate on mobile, and rarely converted a visit into an enrollment inquiry.",
    strategy:
      "Rebuilt the site around a clear enrollment funnel, simplified navigation, and an accessibility pass to meet WCAG AA.",
    outcome:
      "Mobile bounce rate dropped substantially and enrollment inquiry form completions rose within the first month.",
  },
];

export const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/chido-mudhabura-7133172b3",
    icon: Linkedin,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/263719613555",
    icon: MessageCircle,
  },
];
