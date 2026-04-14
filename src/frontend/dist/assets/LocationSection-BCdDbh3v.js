import { j as jsxRuntimeExports, S as Section, C as Container, a as SectionHeading } from "./index-DTSv0ekQ.js";
import { u as useIntersectionObserver } from "./useIntersectionObserver-B6jl5TXb.js";
const MAP_EMBED_URL = "https://www.google.com/maps?q=Doon+University+Rd,+next+to+Yash+Vatika,+Tehri+Nagar,+Ajabpur+Kalan,+Dehradun,+Uttarakhand+248121&output=embed";
const MAPS_LINK = "https://www.google.com/maps/search/The+Queen's+Cafe+Restaurant+Dehradun";
function LocationSection() {
  const { ref, isVisible } = useIntersectionObserver();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { id: "location", variant: "muted", className: "py-20 lg:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeading,
      {
        eyebrow: "Where to Find Us",
        title: "Find Us",
        subtitle: "Conveniently located near Doon University — easy to find, impossible to forget."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: "grid lg:grid-cols-5 gap-8 items-stretch", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "lg:col-span-2 flex flex-col gap-4",
          style: {
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateX(0)" : "translateX(-28px)",
            transition: "opacity 0.7s ease, transform 0.7s ease"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-card rounded-2xl border border-border shadow-card p-6 space-y-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0 mt-0.5 text-xl", children: "📍" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1", children: "Address" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm text-foreground leading-relaxed", children: [
                    "Doon University Rd, next to Yash Vatika,",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    "Tehri Nagar, Ajabpur Kalan,",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    "Dehradun, Uttarakhand 248121"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0 text-xl", children: "🕐" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1", children: "Opening Hours" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-foreground font-medium", children: "Monday – Sunday" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-foreground", children: "11:00 AM – 11:00 PM" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-accent/15 font-body text-xs text-accent-gold font-semibold", children: "Open All Week" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0 text-xl", children: "📞" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1", children: "Phone" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "tel:+917060222486",
                      className: "font-body text-sm font-semibold text-foreground hover:text-accent-gold transition-smooth",
                      "data-ocid": "location.phone_link",
                      children: "+91 70602 22486"
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: MAPS_LINK,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl bg-primary text-primary-foreground font-body text-sm font-semibold hover:bg-accent hover:text-accent-foreground transition-smooth shadow-card",
                "data-ocid": "location.directions_button",
                children: "🗺️ Get Directions on Google Maps"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "lg:col-span-3 rounded-2xl overflow-hidden shadow-elevated border border-border min-h-[360px]",
          style: {
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateX(0)" : "translateX(28px)",
            transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s"
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "iframe",
            {
              src: MAP_EMBED_URL,
              width: "100%",
              height: "100%",
              style: { border: 0, display: "block", minHeight: "360px" },
              allowFullScreen: true,
              loading: "lazy",
              referrerPolicy: "no-referrer-when-downgrade",
              title: "The Queen's Cafe Restaurant location on Google Maps",
              "data-ocid": "location.map_embed"
            }
          )
        }
      )
    ] })
  ] }) });
}
export {
  LocationSection
};
