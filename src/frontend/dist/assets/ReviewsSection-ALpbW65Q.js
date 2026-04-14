import { j as jsxRuntimeExports, S as Section, C as Container } from "./index-DTSv0ekQ.js";
import { a as useStaggeredReveal } from "./useIntersectionObserver-B6jl5TXb.js";
const REVIEWS = [
  {
    id: 1,
    name: "Priya Sharma",
    avatar: "P",
    rating: 5,
    date: "2 weeks ago",
    comment: "Absolutely loved the Paneer Butter Masala! The ambiance is warm and cozy, perfect for a family dinner. Service was super friendly. Will definitely come back!"
  },
  {
    id: 2,
    name: "Rohit Verma",
    avatar: "R",
    rating: 5,
    date: "1 month ago",
    comment: "Best dal makhani I've had in Dehradun. The place has a really nice vibe, not too crowded and the staff is attentive. Great value for money at these prices."
  },
  {
    id: 3,
    name: "Ananya Singh",
    avatar: "A",
    rating: 4,
    date: "3 weeks ago",
    comment: "Tried the cold coffee and peri peri fries — both excellent. The seating is comfortable and the overall vibe is very cafe-like. A bit busy on weekends but worth the wait."
  },
  {
    id: 4,
    name: "Vikram Chauhan",
    avatar: "V",
    rating: 5,
    date: "2 months ago",
    comment: "This cafe is a hidden gem near Doon University. The food quality is consistently good, the presentation is beautiful, and pricing is very reasonable for Dehradun."
  },
  {
    id: 5,
    name: "Neha Rawat",
    avatar: "N",
    rating: 5,
    date: "1 week ago",
    comment: "Visited with my college friends and we all loved it. The chicken tikka masala was rich and flavorful. Portions are generous and the place is spotlessly clean."
  },
  {
    id: 6,
    name: "Amit Bisht",
    avatar: "A",
    rating: 4,
    date: "6 weeks ago",
    comment: "Good food, warm atmosphere. The mango lassi was refreshing. Parking can be a bit tricky but the food and service make it worthwhile."
  },
  {
    id: 7,
    name: "Kavya Thakur",
    avatar: "K",
    rating: 5,
    date: "3 days ago",
    comment: "Finally found a cafe near university that actually serves quality North Indian food at student-friendly prices! The butter chicken and garlic naan combo is unbeatable."
  }
];
const AVATAR_COLORS = [
  "bg-rose-500",
  "bg-indigo-500",
  "bg-emerald-600",
  "bg-amber-600",
  "bg-violet-500",
  "bg-sky-600",
  "bg-pink-500"
];
function GoogleGIcon() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      className: "w-5 h-5",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z",
            fill: "#4285F4"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",
            fill: "#34A853"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z",
            fill: "#FBBC05"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",
            fill: "#EA4335"
          }
        )
      ]
    }
  );
}
function StarRating({
  rating,
  size = "sm"
}) {
  const starSize = size === "lg" ? "text-xl" : "text-sm";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex items-center gap-0.5",
      "aria-label": `${rating} out of 5 stars`,
      children: [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: `${starSize} ${star <= rating ? "text-yellow-400" : "text-muted-foreground/30"}`,
          children: "★"
        },
        star
      ))
    }
  );
}
function ReviewCard({
  review,
  style,
  index
}) {
  const colorClass = AVATAR_COLORS[index % AVATAR_COLORS.length];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style,
      className: "group flex flex-col gap-4 p-6 rounded-2xl bg-card border border-border hover:shadow-elevated hover:-translate-y-0.5 transition-smooth h-full min-w-[280px] sm:min-w-0",
      "data-ocid": `reviews.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: review.rating }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-[10px] text-muted-foreground", children: review.date })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm text-foreground/80 leading-relaxed italic flex-1", children: [
          '"',
          review.comment,
          '"'
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-4 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-9 h-9 rounded-full ${colorClass} flex items-center justify-center text-white font-body text-sm font-bold flex-shrink-0`,
                children: review.avatar
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-body text-sm font-semibold text-foreground leading-tight", children: review.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-body text-[10px] text-muted-foreground flex items-center gap-1 mt-0.5", children: "Google Review" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(GoogleGIcon, {})
        ] })
      ]
    }
  );
}
function ReviewsSection() {
  const { containerRef, getItemStyle } = useStaggeredReveal(REVIEWS.length);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { id: "reviews", variant: "muted", className: "py-20 lg:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold mb-3 font-body", children: "Customer Reviews" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl sm:text-5xl font-bold text-foreground mb-6", children: "⭐ What Our Guests Say" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex flex-wrap items-center justify-center gap-5 px-6 sm:px-8 py-5 bg-card rounded-2xl border border-border shadow-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-5xl font-bold text-accent-gold leading-none", children: "4.6" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-body text-xs text-muted-foreground mt-1 uppercase tracking-wide", children: "out of 5" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:block w-px h-12 bg-border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: 5, size: "lg" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-body text-sm text-muted-foreground mt-1", children: [
            "Based on ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "467" }),
            " Google reviews"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:block w-px h-12 bg-border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: "https://www.google.com/maps/search/The+Queen%27s+Cafe+Restaurant+Dehradun",
            target: "_blank",
            rel: "noopener noreferrer",
            className: "inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-body text-xs font-semibold hover:bg-primary/15 transition-smooth",
            "data-ocid": "reviews.google_link",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(GoogleGIcon, {}),
              "View on Google"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: containerRef,
        className: "\n            flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory\n            sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0\n            lg:grid-cols-3 sm:gap-6\n            [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]\n          ",
        children: REVIEWS.map((review, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "snap-start flex-shrink-0 w-[280px] sm:w-auto sm:flex-shrink",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewCard, { review, style: getItemStyle(i), index: i })
          },
          review.id
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-center gap-1.5 mt-5 sm:hidden",
        "aria-hidden": "true",
        children: REVIEWS.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-border" }, r.id))
      }
    )
  ] }) });
}
export {
  ReviewsSection
};
