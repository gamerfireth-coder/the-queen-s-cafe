import { r as reactExports, j as jsxRuntimeExports, S as Section, C as Container, a as SectionHeading } from "./index-DTSv0ekQ.js";
import { a as useStaggeredReveal } from "./useIntersectionObserver-B6jl5TXb.js";
const GALLERY_ITEMS = [
  {
    id: 1,
    caption: "Paneer Butter Masala",
    category: "Food",
    gradient: "from-amber-900 via-orange-800 to-amber-700",
    colSpan: true
  },
  {
    id: 2,
    caption: "Cozy Dining Area",
    category: "Ambiance",
    gradient: "from-stone-800 via-amber-900 to-stone-700",
    rowSpan: true
  },
  {
    id: 3,
    caption: "Dal Makhani",
    category: "Food",
    gradient: "from-red-900 via-amber-800 to-orange-700"
  },
  {
    id: 4,
    caption: "Cold Coffee Delight",
    category: "Beverages",
    gradient: "from-amber-800 via-yellow-900 to-amber-600"
  },
  {
    id: 5,
    caption: "Chicken Tikka Masala",
    category: "Food",
    gradient: "from-orange-900 via-red-800 to-orange-700",
    colSpan: true
  },
  {
    id: 6,
    caption: "Our Kitchen",
    category: "Kitchen",
    gradient: "from-stone-700 via-stone-800 to-amber-900"
  },
  {
    id: 7,
    caption: "Warm Evening Glow",
    category: "Ambiance",
    gradient: "from-amber-700 via-orange-900 to-stone-800"
  },
  {
    id: 8,
    caption: "Veg Biryani",
    category: "Food",
    gradient: "from-yellow-800 via-amber-700 to-orange-800",
    rowSpan: true
  },
  {
    id: 9,
    caption: "Mango Lassi",
    category: "Beverages",
    gradient: "from-yellow-700 via-amber-600 to-yellow-800"
  },
  {
    id: 10,
    caption: "Table Setting",
    category: "Ambiance",
    gradient: "from-stone-600 via-amber-800 to-stone-700"
  },
  {
    id: 11,
    caption: "Palak Paneer",
    category: "Food",
    gradient: "from-green-900 via-amber-800 to-stone-800"
  },
  {
    id: 12,
    caption: "Weekend Rush",
    category: "Ambiance",
    gradient: "from-amber-900 via-stone-800 to-amber-700",
    colSpan: true
  }
];
const CATEGORY_STYLES = {
  Food: "bg-amber-900/80 text-amber-100",
  Ambiance: "bg-stone-800/80 text-stone-100",
  Beverages: "bg-yellow-800/80 text-yellow-100",
  Kitchen: "bg-orange-900/80 text-orange-100"
};
function GalleryCard({ item, style, onOpen }) {
  const [hovered, setHovered] = reactExports.useState(false);
  const spanClass = [
    item.colSpan ? "col-span-2" : "",
    item.rowSpan ? "row-span-2" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      "data-ocid": `gallery.item.${item.id}`,
      "aria-label": `View: ${item.caption}`,
      style,
      className: `group relative overflow-hidden rounded-2xl shadow-card hover:shadow-elevated transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-left w-full ${spanClass}`,
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      onClick: () => onOpen(item),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute inset-0 bg-gradient-to-br ${item.gradient}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 opacity-25",
            style: {
              backgroundImage: `radial-gradient(ellipse at 30% 40%, rgba(212,165,116,0.5) 0%, transparent 55%),
            radial-gradient(circle at 75% 65%, rgba(107,68,35,0.6) 0%, transparent 45%)`
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: item.rowSpan ? "aspect-[3/4]" : "aspect-square" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-body font-semibold transition-smooth ${CATEGORY_STYLES[item.category]}`,
            style: {
              opacity: hovered ? 0 : 1,
              transform: hovered ? "translateY(-4px)" : "translateY(0)"
            },
            children: item.category
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "absolute inset-0 flex flex-col items-center justify-center gap-2 transition-smooth",
            style: {
              backgroundColor: "rgba(26,15,8,0.72)",
              backdropFilter: "blur(2px)",
              opacity: hovered ? 1 : 0
            },
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-[11px] font-bold uppercase tracking-[0.2em] text-accent-gold", children: item.category }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-white text-center px-5 text-sm sm:text-base leading-snug", children: item.caption }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "svg",
                {
                  className: "w-5 h-5 text-accent-gold/80 mt-1",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "11", cy: "11", r: "6", strokeWidth: "1.5" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { strokeLinecap: "round", strokeWidth: "1.5", d: "M21 21l-3.5-3.5" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { strokeLinecap: "round", strokeWidth: "1.5", d: "M8 11h6M11 8v6" })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 bg-gradient-to-t from-black/30 to-transparent transition-smooth",
            style: { opacity: hovered ? 0 : 1 }
          }
        )
      ]
    }
  );
}
function Lightbox({ item, onClose }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      open: true,
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 m-0 w-full h-full max-w-none max-h-none border-0",
      style: {
        backgroundColor: "rgba(0,0,0,0.88)",
        backdropFilter: "blur(6px)"
      },
      "aria-label": `Gallery lightbox: ${item.caption}`,
      "data-ocid": "gallery.dialog",
      onClick: onClose,
      onKeyDown: (e) => {
        if (e.key === "Escape") onClose();
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "relative rounded-2xl overflow-hidden shadow-elevated max-w-lg w-full",
            onClick: (e) => e.stopPropagation(),
            onKeyDown: (e) => e.stopPropagation(),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `w-full aspect-video bg-gradient-to-br ${item.gradient} relative`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute inset-0 opacity-30",
                      style: {
                        backgroundImage: `radial-gradient(ellipse at 30% 40%, rgba(212,165,116,0.6) 0%, transparent 55%),
                radial-gradient(circle at 75% 65%, rgba(107,68,35,0.7) 0%, transparent 45%)`
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-end p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `inline-block px-2.5 py-1 rounded-full text-xs font-body font-semibold mb-2 ${CATEGORY_STYLES[item.category]}`,
                        children: item.category
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-white text-xl", children: item.caption })
                  ] }) })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "absolute top-4 right-4 text-white/70 hover:text-white transition-smooth w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-sm font-body",
            onClick: onClose,
            "aria-label": "Close lightbox",
            "data-ocid": "gallery.close_button",
            children: "✕"
          }
        )
      ]
    }
  );
}
function GallerySection() {
  const [lightbox, setLightbox] = reactExports.useState(null);
  const { containerRef, getItemStyle } = useStaggeredReveal(
    GALLERY_ITEMS.length,
    { threshold: 0.05 }
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { id: "gallery", variant: "default", className: "py-20 lg:py-28", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeading,
        {
          eyebrow: "Captured Moments",
          title: "Gallery",
          subtitle: "A glimpse into our world — from sizzling dishes to warm, welcoming spaces."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          ref: containerRef,
          className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 auto-rows-[160px] sm:auto-rows-[180px]",
          children: GALLERY_ITEMS.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            GalleryCard,
            {
              item,
              style: getItemStyle(index),
              onOpen: setLightbox
            },
            item.id
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center font-body text-sm text-muted-foreground mt-8", children: "Colours represent authentic flavours and experiences at The Queen's Cafe Restaurant." })
    ] }),
    lightbox && /* @__PURE__ */ jsxRuntimeExports.jsx(Lightbox, { item: lightbox, onClose: () => setLightbox(null) })
  ] });
}
export {
  GallerySection
};
