import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {children}
    </div>
  );
}

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  variant?: "default" | "muted" | "card" | "primary";
}

export function Section({
  id,
  children,
  className = "",
  variant = "default",
}: SectionProps) {
  const bg = {
    default: "bg-background",
    muted: "bg-muted/30",
    card: "bg-card",
    primary: "bg-primary text-primary-foreground",
  }[variant];

  return (
    <section id={id} className={`${bg} ${className}`}>
      {children}
    </section>
  );
}

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

export function Container({
  children,
  className = "",
  size = "xl",
}: ContainerProps) {
  const maxWidths = {
    sm: "max-w-2xl",
    md: "max-w-4xl",
    lg: "max-w-5xl",
    xl: "max-w-7xl",
    full: "max-w-full",
  };

  return (
    <div
      className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${maxWidths[size]} ${className}`}
    >
      {children}
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const textAlign = align === "center" ? "text-center" : "text-left";
  const titleColor = light ? "text-primary-foreground" : "text-foreground";
  const subtitleColor = light
    ? "text-primary-foreground/70"
    : "text-muted-foreground";

  return (
    <div className={`mb-12 ${textAlign}`}>
      {eyebrow && (
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold mb-3 font-body">
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight ${titleColor} mb-4`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`font-body text-base sm:text-lg max-w-2xl ${align === "center" ? "mx-auto" : ""} ${subtitleColor}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
