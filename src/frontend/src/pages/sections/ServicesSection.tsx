import { Container, Section } from "@/components/Layout";
import { useStaggeredReveal } from "@/hooks/useIntersectionObserver";
import type { ReactNode } from "react";

interface ServiceItem {
  id: number;
  icon: ReactNode;
  title: string;
  description: string;
}

function DineInIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-8 h-8"
      aria-hidden="true"
    >
      <path d="M3 11l19-9-9 19-2-8-8-2z" />
    </svg>
  );
}

function CarIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-8 h-8"
      aria-hidden="true"
    >
      <path d="M5 17H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2" />
      <rect x="7" y="15" width="10" height="4" rx="2" />
      <path d="M5 17V9l3-4h8l3 4v8" />
      <circle cx="7.5" cy="19" r="1.5" />
      <circle cx="16.5" cy="19" r="1.5" />
    </svg>
  );
}

function DeliveryBoxIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-8 h-8"
      aria-hidden="true"
    >
      <path d="M21 10V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V10" />
      <path d="M1 6h22v4H1z" />
      <path d="M12 6V22" />
      <path d="M8 6l1-4h6l1 4" />
    </svg>
  );
}

const SERVICES: ServiceItem[] = [
  {
    id: 1,
    icon: <DineInIcon />,
    title: "Dine-In Experience",
    description:
      "Enjoy a cozy, comfortable dining experience in our warm ambiance. Family-friendly seating for up to 40 guests.",
  },
  {
    id: 2,
    icon: <CarIcon />,
    title: "Drive-Through",
    description:
      "Quick and convenient drive-through service for your favorite meals on the go. Available during all operating hours.",
  },
  {
    id: 3,
    icon: <DeliveryBoxIcon />,
    title: "No-Contact Delivery",
    description:
      "Safe, hygienic delivery right to your doorstep. Contactless service for your peace of mind.",
  },
];

function CheckBadge() {
  return (
    <div
      className="absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center"
      style={{ background: "oklch(var(--accent))" }}
      aria-hidden="true"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-3.5 h-3.5"
        role="img"
        aria-label="Available"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </div>
  );
}

export function ServicesSection() {
  const { containerRef, getItemStyle } = useStaggeredReveal(SERVICES.length);

  return (
    <Section
      id="services"
      className="py-20 lg:py-28 bg-primary text-primary-foreground"
    >
      <Container>
        {/* Section heading */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-3 font-body"
            style={{ color: "oklch(var(--accent))" }}
          >
            Our Offerings
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-primary-foreground mb-4">
            How We Serve You
          </h2>
          <p className="font-body text-base sm:text-lg text-primary-foreground/70 max-w-xl mx-auto">
            Whether you're dining in or ordering from home, we ensure every
            experience is fit for royalty.
          </p>
        </div>

        {/* Cards grid */}
        <div
          ref={containerRef}
          className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {SERVICES.map((service, i) => (
            <div
              key={service.id}
              style={getItemStyle(i)}
              className="group relative flex flex-col gap-5 p-7 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/[0.06] backdrop-blur-sm hover:bg-primary-foreground/[0.12] hover:shadow-elevated hover:-translate-y-1.5 transition-smooth overflow-hidden"
              data-ocid={`services.item.${i + 1}`}
            >
              {/* Checkmark badge top-right */}
              <CheckBadge />

              {/* Decorative shimmer on hover */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-primary-foreground/0 group-hover:ring-primary-foreground/10 transition-smooth pointer-events-none" />

              {/* Icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-primary-foreground transition-smooth group-hover:scale-110"
                style={{ background: "oklch(var(--accent) / 0.25)" }}
              >
                {service.icon}
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="font-display text-xl font-bold text-primary-foreground mb-2">
                  {service.title}
                </h3>
                <p className="font-body text-sm text-primary-foreground/70 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Available label */}
              <div className="pt-4 border-t border-primary-foreground/10">
                <span
                  className="inline-flex items-center gap-1.5 font-body text-xs font-bold uppercase tracking-wider"
                  style={{ color: "oklch(var(--accent))" }}
                >
                  <span className="text-base leading-none">✓</span>
                  Available Now
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
