import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports } from "./index-DTSv0ekQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode);
const SLIDES = [
  {
    id: "slide-1",
    gradient: "from-[oklch(0.18_0.06_40)] via-[oklch(0.25_0.08_42)] to-[oklch(0.32_0.10_50)]",
    accent: "from-[oklch(0.65_0.15_55)/20] to-transparent"
  },
  {
    id: "slide-2",
    gradient: "from-[oklch(0.20_0.05_38)] via-[oklch(0.28_0.09_44)] to-[oklch(0.35_0.08_52)]",
    accent: "from-[oklch(0.65_0.15_55)/15] to-transparent"
  },
  {
    id: "slide-3",
    gradient: "from-[oklch(0.16_0.07_42)] via-[oklch(0.22_0.06_40)] to-[oklch(0.30_0.11_48)]",
    accent: "from-[oklch(0.65_0.15_55)/25] to-transparent"
  }
];
const FLOATING_ELEMENTS = [
  { emoji: "🍛", top: "18%", left: "8%", delay: "0s", size: "text-3xl" },
  { emoji: "✨", top: "70%", left: "6%", delay: "1.2s", size: "text-xl" },
  { emoji: "🌿", top: "25%", right: "10%", delay: "0.6s", size: "text-2xl" },
  { emoji: "🍵", top: "65%", right: "8%", delay: "1.8s", size: "text-2xl" }
];
function HeroSection() {
  const [currentSlide, setCurrentSlide] = reactExports.useState(0);
  const [transitioning, setTransitioning] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const interval = setInterval(() => {
      setTransitioning(true);
      const t = setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
        setTransitioning(false);
      }, 600);
      return () => clearTimeout(t);
    }, 5500);
    return () => clearInterval(interval);
  }, []);
  const scrollTo = (id) => {
    var _a;
    return (_a = document.querySelector(id)) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "hero",
      className: "relative min-h-screen flex items-center justify-center overflow-hidden",
      "data-ocid": "hero.section",
      children: [
        SLIDES.map((slide, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `absolute inset-0 bg-gradient-to-br ${slide.gradient} transition-opacity duration-700`,
            style: { opacity: i === currentSlide ? transitioning ? 0 : 1 : 0 },
            "aria-hidden": true
          },
          slide.id
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 opacity-30",
            style: {
              backgroundImage: `radial-gradient(ellipse 80% 50% at 50% -20%, oklch(0.65 0.15 55 / 0.35) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 80%, oklch(0.42 0.11 40 / 0.3) 0%, transparent 50%)`
            },
            "aria-hidden": true
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 opacity-5",
            style: {
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            },
            "aria-hidden": true
          }
        ),
        FLOATING_ELEMENTS.map((el) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `absolute ${el.size} select-none pointer-events-none`,
            style: {
              top: el.top,
              left: "left" in el ? el.left : void 0,
              right: "right" in el ? el.right : void 0,
              animation: `float 4s ease-in-out ${el.delay} infinite`,
              opacity: 0.25,
              filter: "grayscale(0.3)"
            },
            "aria-hidden": true,
            children: el.emoji
          },
          `${el.emoji}-${el.top}`
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fade-in-up", style: { animationDelay: "0.05s" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.25em] text-accent-gold mb-6 px-5 py-2 rounded-full border border-accent/30 bg-white/5 backdrop-blur-md", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "w-1.5 h-1.5 rounded-full bg-accent-gold",
                style: { animation: "pulse 2s ease-in-out infinite" }
              }
            ),
            "Dehradun's Finest Dining",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "w-1.5 h-1.5 rounded-full bg-accent-gold",
                style: { animation: "pulse 2s ease-in-out 1s infinite" }
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "h1",
            {
              className: "font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[0.92] tracking-tight mb-4 fade-in-up",
              style: { animationDelay: "0.2s" },
              children: [
                "The Queen's",
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent-gold italic relative inline-block", children: [
                  "Cafe",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent-gold to-transparent opacity-60",
                      "aria-hidden": true
                    }
                  )
                ] }),
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/90", children: "Restaurant" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-body text-sm sm:text-base text-white/50 mb-5 tracking-wider fade-in-up",
              style: { animationDelay: "0.3s" },
              lang: "hi",
              children: "थे क्वीन'स कैफे रेस्टोरेंट"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-display text-xl sm:text-2xl lg:text-3xl text-accent-gold italic mb-10 fade-in-up",
              style: { animationDelay: "0.4s" },
              children: '"Where Taste Meets Royalty"'
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 fade-in-up",
              style: { animationDelay: "0.55s" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => scrollTo("#menu"),
                    className: "group relative inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-body font-semibold text-base overflow-hidden transition-smooth shadow-elevated",
                    style: {
                      background: "oklch(var(--accent))",
                      color: "oklch(var(--accent-foreground))"
                    },
                    "data-ocid": "hero.view_menu_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative z-10 flex items-center gap-2.5", children: [
                        "🍽️ View Menu",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "transition-smooth group-hover:translate-x-0.5", children: "→" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth",
                          style: {
                            background: "oklch(calc(var(--accent-l, 0.65) + 0.05) 0.15 55)"
                          },
                          "aria-hidden": true
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "tel:+917060222486",
                    className: "inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white/10 text-white font-body font-semibold text-base border border-white/25 backdrop-blur-sm hover:bg-white/20 transition-smooth",
                    "data-ocid": "hero.order_now_button",
                    children: "📞 Order Now"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white/8 backdrop-blur-md border border-white/15 fade-in-up",
              style: { animationDelay: "0.7s" },
              "data-ocid": "hero.rating_badge",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-0.5",
                    "aria-label": "4.6 out of 5 stars",
                    children: [
                      [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-yellow-400 text-sm", "aria-hidden": true, children: "★" }, i)),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-yellow-400/50 text-sm", "aria-hidden": true, children: "★" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-4 bg-white/20", "aria-hidden": true }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-sm font-bold text-white", children: "4.6" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-xs text-white/55", children: "467 Google Reviews" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => scrollTo("#about"),
            className: "absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-white/50 hover:text-white transition-smooth group",
            "aria-label": "Scroll to About section",
            "data-ocid": "hero.scroll_down_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-[10px] uppercase tracking-[0.2em] group-hover:text-accent-gold transition-smooth", children: "Explore" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-5 h-5 animate-bounce" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-8 right-6 z-10 flex flex-col gap-2",
            role: "tablist",
            "aria-label": "Hero slides",
            children: SLIDES.map((slide, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": i === currentSlide,
                onClick: () => {
                  setCurrentSlide(i);
                  setTransitioning(false);
                },
                className: "w-1 rounded-full transition-all duration-400",
                style: {
                  height: i === currentSlide ? "2rem" : "0.75rem",
                  background: i === currentSlide ? "oklch(var(--accent))" : "rgba(255,255,255,0.35)"
                },
                "aria-label": `Go to slide ${i + 1}`
              },
              slide.id
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-0 left-0 right-0 h-32 pointer-events-none",
            style: {
              background: "linear-gradient(to bottom, transparent, oklch(0.97 0.01 60 / 0.15))"
            },
            "aria-hidden": true
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-12px) rotate(3deg); }
          66% { transform: translateY(-6px) rotate(-2deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
      ` })
      ]
    }
  );
}
export {
  HeroSection
};
