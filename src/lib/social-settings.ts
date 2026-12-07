import { z } from "zod";

export const SOCIAL_PLATFORMS = ["whatsapp", "facebook", "instagram", "phone", "email"] as const;
export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];

export function isSocialUrl(platform: SocialPlatform, value: string) {
  if (platform === "phone") return /^tel:\+[1-9]\d{6,14}$/.test(value);
  if (platform === "email") return /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  try {
    const url = new URL(value);
    const hosts = {
      whatsapp: ["wa.me", "api.whatsapp.com", "web.whatsapp.com", "chat.whatsapp.com"],
      facebook: ["facebook.com", "www.facebook.com", "m.facebook.com", "fb.com"],
      instagram: ["instagram.com", "www.instagram.com"],
      phone: [],
      email: [],
    };
    return url.protocol === "https:" && !url.username && !url.password && hosts[platform].includes(url.hostname) && url.pathname !== "/";
  } catch { return false; }
}

const platformLabels: Record<SocialPlatform, string> = {
  whatsapp: "WhatsApp",
  facebook: "Facebook",
  instagram: "Instagram",
  phone: "Call",
  email: "Email",
};

const linkSchema = (platform: SocialPlatform) => z.object({
  enabled: z.boolean(),
  url: z.string().trim().max(1000).refine((url) => url === "" || isSocialUrl(platform, url), `Enter a valid ${platformLabels[platform]} destination.`),
}).refine((link) => !link.enabled || link.url !== "", "An enabled icon needs a destination.");

export const socialSettingsSchema = z.object({
  enabled: z.boolean(),
  position: z.enum(["left", "right"]),
  whatsapp: linkSchema("whatsapp"),
  facebook: linkSchema("facebook"),
  instagram: linkSchema("instagram"),
  phone: linkSchema("phone").default({ enabled: true, url: "tel:+919237046971" }),
  email: linkSchema("email").default({ enabled: true, url: "mailto:sakhisutaofficialpi@gmail.com" }),
});
export type SocialSettings = z.infer<typeof socialSettingsSchema>;
export function parseSocialSettings(value: unknown): SocialSettings | null {
  const result = socialSettingsSchema.safeParse(value);
  return result.success ? result.data : null;
}