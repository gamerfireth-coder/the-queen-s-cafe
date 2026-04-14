import { j as jsxRuntimeExports, S as Section, C as Container } from "./index-DTSv0ekQ.js";
import { u as useIntersectionObserver } from "./useIntersectionObserver-B6jl5TXb.js";
const MAPS_LINK = "https://www.google.com/maps/search/The+Queen's+Cafe+Restaurant+Dehradun";
const ZOMATO_LINK = "https://www.zomato.com/dehradun/search?q=The+Queen%27s+Cafe+Restaurant";
function ContactSection() {
  const { ref, isVisible } = useIntersectionObserver();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Section,
    {
      id: "contact",
      className: "py-20 lg:py-28 bg-primary text-primary-foreground relative overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-64 h-64 rounded-full bg-accent/10 -translate-y-1/2 translate-x-1/3 pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/4 pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/2 left-1/2 w-80 h-80 rounded-full bg-accent/5 -translate-x-1/2 -translate-y-1/2 pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Container, { size: "md", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref,
            className: "relative z-10 text-center",
            style: {
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(28px)",
              transition: "opacity 0.7s ease, transform 0.7s ease"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block font-body text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold mb-4", children: "Get In Touch" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-4xl sm:text-5xl font-bold text-primary-foreground leading-tight mb-4", children: [
                "We'd Love to Hear",
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-accent-gold", children: "From You" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-base sm:text-lg text-primary-foreground/70 max-w-lg mx-auto mb-10", children: "Visit us, call us, or order online. We'd love to hear from you!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-10",
                  style: {
                    opacity: isVisible ? 1 : 0,
                    transition: "opacity 0.7s ease 0.15s"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "a",
                      {
                        href: "tel:+917060222486",
                        className: "flex items-center gap-2.5 font-body text-sm font-medium text-primary-foreground/80 hover:text-accent-gold transition-smooth group",
                        "data-ocid": "contact.phone_link",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-base group-hover:bg-accent/30 transition-smooth", children: "📞" }),
                          "+91 70602 22486"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:block w-px h-5 bg-white/20" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 font-body text-sm text-primary-foreground/60", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-base", children: "📍" }),
                      "Doon University Rd, Dehradun"
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col sm:flex-row items-center justify-center gap-4 mb-12",
                  style: {
                    opacity: isVisible ? 1 : 0,
                    transition: "opacity 0.7s ease 0.25s"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "a",
                      {
                        href: ZOMATO_LINK,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-accent text-accent-foreground font-body font-semibold text-base hover:bg-accent/90 transition-smooth shadow-elevated w-full sm:w-auto min-w-[200px]",
                        "data-ocid": "contact.order_online_button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: "❤️" }),
                          "Order Online"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "a",
                      {
                        href: MAPS_LINK,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-transparent text-primary-foreground font-body font-semibold text-base border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-smooth w-full sm:w-auto min-w-[200px]",
                        "data-ocid": "contact.directions_button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: "🗺️" }),
                          "Get Directions"
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "pt-8 border-t border-white/10",
                  style: {
                    opacity: isVisible ? 1 : 0,
                    transition: "opacity 0.7s ease 0.35s"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg sm:text-xl italic text-accent-gold/80", children: `"The Queen's Cafe — Where Taste Meets Royalty"` })
                }
              )
            ]
          }
        ) })
      ]
    }
  );
}
export {
  ContactSection
};
