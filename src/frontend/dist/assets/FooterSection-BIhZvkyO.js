import { j as jsxRuntimeExports, C as Container, b as Crown } from "./index-DTSv0ekQ.js";
const FOOTER_NAV = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Services", href: "#services" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" }
];
function FacebookIcon() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "currentColor",
      className: "w-5 h-5",
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" })
    }
  );
}
function InstagramIcon() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "currentColor",
      className: "w-5 h-5",
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" })
    }
  );
}
function FooterSection() {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const hostname = typeof window !== "undefined" ? window.location.hostname : "";
  const handleNavClick = (href) => {
    var _a;
    (_a = document.querySelector(href)) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "footer",
    {
      className: "relative overflow-hidden text-primary-foreground",
      style: { backgroundColor: "oklch(0.28 0.06 40)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none opacity-30",
            style: {
              background: "radial-gradient(ellipse at top right, oklch(0.65 0.15 55 / 0.15) 0%, transparent 60%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 pt-14 pb-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
                    style: { backgroundColor: "oklch(0.65 0.15 55)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-5 h-5 text-primary-foreground" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg font-bold text-accent-gold leading-tight", children: "The Queen's Cafe" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-body text-xs text-primary-foreground/50 leading-tight mt-0.5", children: "थे क्वीन'स कैफे रेस्टोरेंट" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-primary-foreground/60 leading-relaxed mb-5", children: "Authentic North Indian cuisine served with warmth and royalty. A beloved dining destination in the heart of Dehradun." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "tel:+917060222486",
                    className: "flex items-center gap-2.5 font-body text-sm text-primary-foreground/80 hover:text-accent-gold transition-smooth",
                    "data-ocid": "footer.phone_link",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "📞" }),
                      "+91 70602 22486"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 font-body text-sm text-primary-foreground/60", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "🕐" }),
                  "Open Daily: 11:00 AM – 11:00 PM"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 font-body text-sm text-primary-foreground/60", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-shrink-0 mt-0.5", children: "📍" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Dehradun, Uttarakhand 248121" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "https://facebook.com",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": "The Queen's Cafe on Facebook",
                    className: "w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-primary-foreground/70 hover:bg-accent/30 hover:text-accent-gold transition-smooth",
                    "data-ocid": "footer.facebook_link",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(FacebookIcon, {})
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "https://instagram.com",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": "The Queen's Cafe on Instagram",
                    className: "w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-primary-foreground/70 hover:bg-accent/30 hover:text-accent-gold transition-smooth",
                    "data-ocid": "footer.instagram_link",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramIcon, {})
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/40 mb-5", children: "Quick Links" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5", children: FOOTER_NAV.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => handleNavClick(link.href),
                  className: "font-body text-sm text-primary-foreground/65 hover:text-accent-gold transition-smooth text-left",
                  "data-ocid": `footer.${link.label.toLowerCase()}_link`,
                  children: link.label
                }
              ) }, link.href)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/40 mb-5", children: "Opening Hours" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5 font-body text-sm text-primary-foreground/65", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Monday – Friday" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground/90 font-medium", children: "11 AM – 11 PM" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Saturday" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground/90 font-medium", children: "11 AM – 11 PM" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Sunday" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground/90 font-medium", children: "11 AM – 11 PM" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 pt-3 border-t border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/20 font-body text-xs text-accent-gold font-semibold", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-accent-gold inline-block" }),
                  "Open All Week"
                ] }) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 border-t border-white/10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center sm:items-start gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-xs text-primary-foreground/40 text-center sm:text-left", children: [
                "© ",
                year,
                " The Queen's Cafe Restaurant. All rights reserved."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-primary-foreground/25 text-center sm:text-left", children: "Best Cafe in Dehradun | North Indian Restaurant Dehradun" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-xs text-primary-foreground/35 text-center sm:text-right", children: [
              "Built with love using",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "hover:text-accent-gold transition-smooth underline underline-offset-2",
                  children: "caffeine.ai"
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
export {
  FooterSection
};
