import { r as reactExports, j as jsxRuntimeExports, S as Section, C as Container, a as SectionHeading } from "./index-DTSv0ekQ.js";
import { a as useStaggeredReveal } from "./useIntersectionObserver-B6jl5TXb.js";
const MENU_ITEMS = [
  // North Indian
  {
    id: 1,
    name: "Paneer Butter Masala",
    description: "Creamy tomato gravy with soft cottage cheese cubes and aromatic spices",
    price: "₹280",
    category: "north-indian"
  },
  {
    id: 2,
    name: "Dal Makhani",
    description: "Slow-cooked black lentils simmered overnight in butter and cream",
    price: "₹220",
    category: "north-indian"
  },
  {
    id: 3,
    name: "Chicken Tikka Masala",
    description: "Tandoor-grilled chicken in rich smoky tomato-cream masala",
    price: "₹320",
    category: "north-indian",
    badge: "non-veg"
  },
  {
    id: 4,
    name: "Palak Paneer",
    description: "Fresh spinach purée with golden-fried cottage cheese and mild spices",
    price: "₹260",
    category: "north-indian"
  },
  {
    id: 5,
    name: "Butter Chicken",
    description: "Tender chicken in velvety makhani sauce with fenugreek",
    price: "₹340",
    category: "north-indian",
    badge: "non-veg"
  },
  {
    id: 6,
    name: "Veg Biryani",
    description: "Fragrant basmati with seasonal vegetables, saffron and fried onions",
    price: "₹240",
    category: "north-indian"
  },
  {
    id: 7,
    name: "Garlic Naan",
    description: "Tandoor-baked flatbread topped with garlic butter and coriander",
    price: "₹60",
    category: "north-indian"
  },
  {
    id: 8,
    name: "Roti Basket",
    description: "Assorted fresh rotis — plain, butter and missi served warm",
    price: "₹80",
    category: "north-indian"
  },
  // Snacks
  {
    id: 9,
    name: "Peri Peri Fries",
    description: "Crispy golden fries dusted with tangy peri peri spice blend",
    price: "₹170",
    category: "snacks"
  },
  {
    id: 10,
    name: "Paneer 65",
    description: "Deep-fried cottage cheese tossed in fiery South Indian spices",
    price: "₹300",
    category: "snacks"
  },
  {
    id: 11,
    name: "Corn & Quesadilla",
    description: "Grilled wrap filled with sweet corn, peppers and melted cheese",
    price: "₹290",
    category: "snacks"
  },
  {
    id: 12,
    name: "Veg Spring Rolls",
    description: "Crispy rolls stuffed with wok-tossed vegetables and glass noodles",
    price: "₹180",
    category: "snacks"
  },
  {
    id: 13,
    name: "Chicken Popcorn",
    description: "Bite-sized crispy chicken bites with smoky herb seasoning",
    price: "₹250",
    category: "snacks",
    badge: "non-veg"
  },
  {
    id: 14,
    name: "Masala Papad",
    description: "Roasted papad topped with chopped onion, tomato and green chutney",
    price: "₹80",
    category: "snacks"
  },
  // Beverages
  {
    id: 15,
    name: "Cold Coffee",
    description: "Rich blended cold coffee with a hint of vanilla, served chilled",
    price: "₹150",
    category: "beverages"
  },
  {
    id: 16,
    name: "Mango Lassi",
    description: "Thick yoghurt blended with Alphonso mango pulp and cardamom",
    price: "₹120",
    category: "beverages"
  },
  {
    id: 17,
    name: "Masala Chai",
    description: "Hand-brewed spiced tea with ginger, cardamom and fresh milk",
    price: "₹60",
    category: "beverages"
  },
  {
    id: 18,
    name: "Fresh Lime Soda",
    description: "Zesty lime juice with soda — choice of sweet, salty or masala",
    price: "₹90",
    category: "beverages"
  },
  {
    id: 19,
    name: "Virgin Mojito",
    description: "Mint, lime and sugar syrup topped with fizzy soda over ice",
    price: "₹140",
    category: "beverages"
  },
  {
    id: 20,
    name: "Strawberry Shake",
    description: "Thick milkshake blended with fresh strawberries and ice cream",
    price: "₹160",
    category: "beverages"
  }
];
const TABS = [
  { id: "north-indian", label: "North Indian", emoji: "🍛" },
  { id: "snacks", label: "Snacks", emoji: "🥟" },
  { id: "beverages", label: "Beverages", emoji: "☕" }
];
function VegBadge({ isNonVeg }) {
  const color = isNonVeg ? "#c0392b" : "#27ae60";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "inline-flex items-center justify-center w-5 h-5 rounded-sm border-2 flex-shrink-0",
      style: { borderColor: color },
      "aria-label": isNonVeg ? "Non-vegetarian" : "Vegetarian",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "w-2.5 h-2.5 rounded-full",
          style: { backgroundColor: color }
        }
      )
    }
  );
}
function MenuCard({ item, index, style }) {
  const isNonVeg = item.badge === "non-veg";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      "data-ocid": `menu.item.${index + 1}`,
      style,
      className: "group bg-card rounded-2xl border border-border p-5 flex flex-col gap-3 shadow-card hover:shadow-elevated hover:scale-[1.02] transition-smooth",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-10 h-10 bg-accent/5 rounded-bl-3xl pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-snug flex-1 min-w-0", children: item.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(VegBadge, { isNonVeg })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground leading-relaxed flex-1", children: item.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-3 border-t border-border mt-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-accent-gold text-xl tracking-tight", children: item.price }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "font-body text-xs px-2 py-0.5 rounded-full",
              style: {
                backgroundColor: isNonVeg ? "rgba(192,57,43,0.12)" : "rgba(39,174,96,0.12)",
                color: isNonVeg ? "#c0392b" : "#27ae60"
              },
              children: isNonVeg ? "Non-Veg" : "Veg"
            }
          )
        ] })
      ]
    }
  );
}
function MenuSection() {
  const [activeTab, setActiveTab] = reactExports.useState("north-indian");
  const filtered = MENU_ITEMS.filter((item) => item.category === activeTab);
  const { containerRef, getItemStyle } = useStaggeredReveal(filtered.length, {
    threshold: 0.05
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { id: "menu", variant: "muted", className: "py-20 lg:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeading,
      {
        eyebrow: "Our Menu",
        title: "Crafted With Passion",
        subtitle: "Every dish is prepared fresh daily using locally sourced ingredients and time-honoured recipes."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-center gap-2 sm:gap-3 mb-12 flex-wrap",
        role: "tablist",
        "aria-label": "Menu categories",
        children: TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": isActive,
              onClick: () => setActiveTab(tab.id),
              "data-ocid": `menu.${tab.id}.tab`,
              className: [
                "relative px-6 py-2.5 rounded-full font-body font-semibold text-sm transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 flex items-center gap-1.5",
                isActive ? "bg-primary text-primary-foreground shadow-card border border-accent/40" : "bg-card text-muted-foreground border border-border hover:border-accent/50 hover:text-foreground"
              ].join(" "),
              children: [
                isActive && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 rounded-full ring-1 ring-accent/50 pointer-events-none" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", children: tab.emoji }),
                tab.label
              ]
            },
            tab.id
          );
        })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: containerRef,
        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
        role: "tabpanel",
        children: filtered.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MenuCard, { item, index, style: getItemStyle(index) }) }, item.id))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-6 mt-10 font-body text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center justify-center w-5 h-5 rounded-sm border-2 border-[#27ae60]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-[#27ae60]" }) }),
        "Vegetarian"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center justify-center w-5 h-5 rounded-sm border-2 border-[#c0392b]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-[#c0392b]" }) }),
        "Non-Vegetarian"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "a",
      {
        href: "tel:+917060222486",
        className: "inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-body font-semibold hover:bg-accent hover:text-accent-foreground transition-smooth shadow-card",
        "data-ocid": "menu.call_to_order_button",
        children: "📞 Call to Order"
      }
    ) })
  ] }) });
}
export {
  MenuSection
};
