import { j as jsxRuntimeExports, S as Section, C as Container, a as SectionHeading } from "./index-DTSv0ekQ.js";
import { u as useIntersectionObserver, a as useStaggeredReveal } from "./useIntersectionObserver-B6jl5TXb.js";
const STATS = [
  { value: "4.6★", label: "Google Rating", icon: "⭐" },
  { value: "467+", label: "Happy Reviews", icon: "💬" },
  { value: "₹200–400", label: "Per Person", icon: "💰" },
  { value: "Open Till 11PM", label: "Every Day", icon: "🕙" }
];
const BADGES = [
  { label: "North Indian Cuisine", icon: "🍛" },
  { label: "Family Friendly", icon: "👨‍👩‍👧" },
  { label: "Warm Ambiance", icon: "✨" },
  { label: "Affordable Prices", icon: "🤝" }
];
function AboutSection() {
  const { ref: textRef, isVisible: textVisible } = useIntersectionObserver();
  const { containerRef, getItemStyle } = useStaggeredReveal(STATS.length, {
    threshold: 0.1
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { id: "about", variant: "muted", className: "py-20 lg:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeading,
      {
        eyebrow: "Our Story",
        title: "A Royal Dining Experience",
        subtitle: "Rooted in tradition, celebrated by Dehradun"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-14 lg:gap-20 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          ref: textRef,
          style: {
            opacity: textVisible ? 1 : 0,
            transform: textVisible ? "translateX(0)" : "translateX(-28px)",
            transition: "opacity 0.75s ease, transform 0.75s ease"
          },
          "data-ocid": "about.text_panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-12 h-1 rounded-full mb-6",
                style: { background: "oklch(var(--accent))" },
                "aria-hidden": true
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-base sm:text-lg text-muted-foreground leading-relaxed mb-5", children: "The Queen's Cafe Restaurant in Dehradun offers a cozy ambiance with delicious North Indian cuisine at affordable prices. Known for its warm service and beautiful presentation, it's a favorite spot for families and friends." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-base text-muted-foreground leading-relaxed mb-8", children: "Nestled near Doon University Road, we bring the heart of Uttarakhand's culinary tradition to your table — with fresh ingredients, generous portions, and the kind of hospitality that keeps guests coming back for more." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex flex-wrap gap-2.5 mb-8",
                "data-ocid": "about.badges",
                children: BADGES.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-card text-foreground font-body text-sm font-medium border border-border shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-smooth",
                    children: [
                      b.icon,
                      " ",
                      b.label
                    ]
                  },
                  b.label
                ))
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "https://maps.google.com/?q=The+Queen%27s+Cafe+Restaurant+Dehradun",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-card border border-border text-muted-foreground font-body text-sm hover:border-accent/50 hover:text-foreground transition-smooth group",
                "data-ocid": "about.location_link",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "📍" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    "Doon University Rd, Tehri Nagar,",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Dehradun, Uttarakhand" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-0 group-hover:opacity-100 transition-smooth text-accent-gold text-xs ml-1", children: "→" })
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: containerRef, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4 mb-4", children: STATS.map((stat, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: getItemStyle(idx),
            className: "relative p-5 rounded-2xl bg-card border border-border shadow-card hover:shadow-elevated hover:-translate-y-1 transition-smooth overflow-hidden group",
            "data-ocid": `about.stat.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute top-0 right-0 w-20 h-20 rounded-bl-3xl opacity-50 transition-smooth group-hover:opacity-80",
                  style: {
                    background: "radial-gradient(circle at top right, oklch(var(--accent) / 0.12), transparent 70%)"
                  },
                  "aria-hidden": true
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl mb-2 block", "aria-hidden": true, children: stat.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl sm:text-3xl font-bold text-accent-gold mb-1 leading-none", children: stat.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-body text-xs sm:text-sm text-muted-foreground font-medium", children: stat.label })
            ]
          },
          stat.label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: getItemStyle(4),
            className: "relative rounded-2xl overflow-hidden h-44 shadow-card group",
            "data-ocid": "about.image_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 transition-smooth group-hover:scale-105",
                  style: {
                    background: `
                    linear-gradient(135deg,
                      oklch(0.22 0.07 42) 0%,
                      oklch(0.35 0.09 48) 40%,
                      oklch(0.45 0.12 52) 70%,
                      oklch(0.55 0.10 55) 100%
                    )`
                  },
                  "aria-hidden": true
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 opacity-20",
                  style: {
                    backgroundImage: `radial-gradient(circle at 20% 50%, oklch(0.65 0.15 55 / 0.6) 0%, transparent 40%),
                    radial-gradient(circle at 80% 30%, oklch(0.75 0.08 48 / 0.4) 0%, transparent 35%)`
                  },
                  "aria-hidden": true
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl mb-2", "aria-hidden": true, children: "🏡" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-white/90 text-lg font-bold italic", children: '"A Home Away From Home"' })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 left-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", "aria-hidden": true, children: "📍" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-sm text-white font-medium", children: "Tehri Nagar, Ajabpur Kalan, Dehradun" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm border border-white/10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-yellow-400 text-xs", "aria-hidden": true, children: "★" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-xs font-bold text-white", children: "4.6/5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-xs text-white/60", children: "Google Reviews" })
              ] })
            ]
          }
        )
      ] })
    ] })
  ] }) });
}
export {
  AboutSection
};
