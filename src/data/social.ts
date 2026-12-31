export type SocialPlatformId = "github" | "linkedin" | "instagram" | "email";

export interface SocialChannel {
  id: SocialPlatformId;
  code: string;
  platform: string;
  handle: string;
  url: string;
  copyValue: string;
  roleLabel: string;
  description: string;
  accent: "cyan" | "amber" | "coral";
  isExternal: boolean;
}

export const GITHUB_USERNAME = "swatigrh3";
export const CONTACT_EMAIL = "swatirhiremath@gmail.com";

/**
 * Exact verified social channels for SWATI GRH3.
 * No other social media profiles are invented or included.
 */
export const VERIFIED_SOCIALS: SocialChannel[] = [
  {
    id: "github",
    code: "SOC-01",
    platform: "GitHub",
    handle: "@swatigrh3",
    url: "https://github.com/swatigrh3",
    copyValue: "https://github.com/swatigrh3",
    roleLabel: "Code & Repositories",
    description:
      "Public source code, experiments, and learning repositories pulled live from the GitHub REST API.",
    accent: "cyan",
    isExternal: true,
  },
  {
    id: "linkedin",
    code: "SOC-02",
    platform: "LinkedIn",
    handle: "in/swatigrhiremath",
    url: "https://www.linkedin.com/in/swatigrhiremath",
    copyValue: "https://www.linkedin.com/in/swatigrhiremath",
    roleLabel: "Professional Network",
    description:
      "BCA student at KLE JT BCA, Gadag — early startup UI/UX experience, local business web builds, guest speaking, and Rotaract leadership.",
    accent: "cyan",
    isExternal: true,
  },
  {
    id: "instagram",
    code: "SOC-03",
    platform: "Instagram",
    handle: "@swati_grh3",
    url: "https://www.instagram.com/swati_grh3/",
    copyValue: "https://www.instagram.com/swati_grh3/",
    roleLabel: "Creative Identity",
    description:
      "Personal creative space and visual presence. No unverified feed API connected — no fabricated posts or metrics displayed.",
    accent: "amber",
    isExternal: true,
  },
  {
    id: "email",
    code: "SOC-04",
    platform: "Email",
    handle: CONTACT_EMAIL,
    url: `mailto:${CONTACT_EMAIL}`,
    copyValue: CONTACT_EMAIL,
    roleLabel: "Direct Channel",
    description:
      "Direct inbox for collaborations, opportunities, speaking invites, and meaningful technical conversations.",
    accent: "cyan",
    isExternal: false,
  },
];

export const CONNECT_COPY = {
  headline: "Let's build something meaningful.",
  supportingText:
    "Have an idea, opportunity, collaboration or just something interesting to discuss? Let's connect.",
};
