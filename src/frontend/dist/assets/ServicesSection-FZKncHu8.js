import { j as jsxRuntimeExports, S as Section, C as Container } from "./index-DTSv0ekQ.js";
import { a as useStaggeredReveal } from "./useIntersectionObserver-B6jl5TXb.js";
function DineInIcon() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "w-8 h-8",
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 11l19-9-9 19-2-8-8-2z" })
    }
  );
}
function CarIcon() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "w-8 h-8",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 17H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "7", y: "15", width: "10", height: "4", rx: "2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 17V9l3-4h8l3 4v8" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "7.5", cy: "19", r: "1.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "16.5", cy: "19", r: "1.5" })
      ]
    }
  );
}
function DeliveryBoxIcon() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "w-8 h-8",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 10V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M1 6h22v4H1z" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 6V22" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 6l1-4h6l1 4" })
      ]
    }
  );
}
const SERVICES = [
  {
    id: 1,
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DineInIcon, {}),
    title: "Dine-In Experience",
    description: "Enjoy a cozy, comfortable dining experience in our warm ambiance. Family-friendly seating for up to 40 guests."
  },
  {
    id: 2,
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CarIcon, {}),
    title: "Drive-Through",
    description: "Quick and convenient drive-through service for your favorite meals on the go. Available during all operating hours."
  },
  {
    id: 3,
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DeliveryBoxIcon, {}),
    title: "No-Contact Delivery",
    description: "Safe, hygienic delivery right to your doorstep. Contactless service for your peace of mind."
  }
];
function CheckBadge() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center",
      style: { background: "oklch(var(--accent))" },
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "white",
          strokeWidth: "2.5",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          className: "w-3.5 h-3.5",
          role: "img",
          "aria-label": "Available",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "20 6 9 17 4 12" })
        }
      )
    }
  );
}
function ServicesSection() {
  const { containerRef, getItemStyle } = useStaggeredReveal(SERVICES.length);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Section,
    {
      id: "services",
      className: "py-20 lg:py-28 bg-primary text-primary-foreground",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-14", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-3 font-body",
              style: { color: "oklch(var(--accent))" },
              children: "Our Offerings"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl sm:text-5xl font-bold text-primary-foreground mb-4", children: "How We Serve You" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-base sm:text-lg text-primary-foreground/70 max-w-xl mx-auto", children: "Whether you're dining in or ordering from home, we ensure every experience is fit for royalty." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: containerRef,
            className: "grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto",
            children: SERVICES.map((service, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                style: getItemStyle(i),
                className: "group relative flex flex-col gap-5 p-7 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/[0.06] backdrop-blur-sm hover:bg-primary-foreground/[0.12] hover:shadow-elevated hover:-translate-y-1.5 transition-smooth overflow-hidden",
                "data-ocid": `services.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CheckBadge, {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-2xl ring-1 ring-inset ring-primary-foreground/0 group-hover:ring-primary-foreground/10 transition-smooth pointer-events-none" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-16 h-16 rounded-2xl flex items-center justify-center text-primary-foreground transition-smooth group-hover:scale-110",
                      style: { background: "oklch(var(--accent) / 0.25)" },
                      children: service.icon
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-primary-foreground mb-2", children: service.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-primary-foreground/70 leading-relaxed", children: service.description })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-4 border-t border-primary-foreground/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "inline-flex items-center gap-1.5 font-body text-xs font-bold uppercase tracking-wider",
                      style: { color: "oklch(var(--accent))" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base leading-none", children: "✓" }),
                        "Available Now"
                      ]
                    }
                  ) })
                ]
              },
              service.id
            ))
          }
        )
      ] })
    }
  );
}
export {
  ServicesSection
};
