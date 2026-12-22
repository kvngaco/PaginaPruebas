import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { supportContent, type SupportVariant } from "@/content/support";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppLink } from "@/lib/whatsapp";

// La firma de buildWhatsAppLink está en español y es del sitio de Costa Rica.
function supportLink(variant: SupportVariant, context: string): string {
  return variant === "cr"
    ? buildWhatsAppLink(context)
    : `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(context)}`;
}

export function SupportOptions({ variant }: { variant: SupportVariant }) {
  const { eyebrow, title, subtitle, plans } = supportContent[variant];
  return (
    <section
      id={variant === "us-en" ? "support" : "soporte"}
      className="section-y border-y border-border bg-muted/30"
    >
      <div className="container-page">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className="mt-12 grid divide-y divide-border rounded-lg border border-border bg-card md:grid-cols-2 md:divide-x md:divide-y-0">
          {plans.map((plan) => (
            <div key={plan.id} className="flex flex-col p-6 sm:p-8">
              <h3 className="text-xl font-heading font-bold">{plan.name}</h3>
              <p className="mt-2 text-muted-foreground">{plan.summary}</p>
              <ul className="mt-5 mb-7 flex-1 list-disc space-y-2 pl-5 text-sm marker:text-primary">
                {plan.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              <Button asChild size="lg" className="w-full sm:w-fit">
                <a
                  href={supportLink(variant, plan.whatsappContext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-pulse-event="quote_request"
                  data-pulse-meta={JSON.stringify({ service_slug: plan.id, channel: "whatsapp" })}
                >
                  {plan.cta}
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
