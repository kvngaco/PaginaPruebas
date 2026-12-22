import { siteConfig } from "./site-config";

/** Correo a Keylan con copia a Kevin. */
export function buildMailto(subject?: string): string {
  const { email, emailCc } = siteConfig.contact;
  const params = [`cc=${emailCc}`];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  return `mailto:${email}?${params.join("&")}`;
}
