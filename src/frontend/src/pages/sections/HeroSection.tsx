import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

const SLIDES = [
  {
    id: "slide-1",
    gradient:
      "from-[oklch(0.18_0.06_40)] via-[oklch(0.25_0.08_42)] to-[oklch(0.32_0.10_50)]",
    accent: "from-[oklch(0.65_0.15_55)/20] to-transparent",
  },
  {
    id: "slide-2",
    gradient:
      "from-[oklch(0.20_0.05_38)] via-[oklch(0.28_0.09_44)] to-[oklch(0.35_0.08_52)]",
    accent: "from-[oklch(0.65_0.15_55)/15] to-transparent",
  },
  {
    id: "slide-3",
    gradient:
      "from-[oklch(0.16_0.07_42)] via-[oklch(0.22_0.06_40)] to-[oklch(0.30_0.11_48)]",
    accent: "from-[oklch(0.65_0.15_55)/25] to-transparent",
  },
];

const FLOATING_ELEMENTS = [
  { emoji: "🍛", top: "18%", left: "8%", delay: "0s", size: "text-3xl" },
  { emoji: "✨", top: "70%", left: "6%", delay: "1.2s", size: "text-xl" },
  { emoji: "🌿", top: "25%", right: "10%", delay: "0.6s", size: "text-2xl" },
  { emoji: "🍵", top: "65%", right: "8%", delay: "1.8s", size: "text-2xl" },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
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

  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Animated gradient background */}
      {SLIDES.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} transition-opacity duration-700`}
          style={{ opacity: i === currentSlide ? (transitioning ? 0 : 1) : 0 }}
          aria-hidden
        />
      ))}

      {/* Decorative mesh overlay */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(ellipse 80% 50% at 50% -20%, oklch(0.65 0.15 55 / 0.35) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 80%, oklch(0.42 0.11 40 / 0.3) 0%, transparent 50%)`,
        }}
        aria-hidden
      />

      {/* Subtle texture pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden
      />

      {/* Floating decorative elements */}
      {FLOATING_ELEMENTS.map((el) => (
        <div
          key={`${el.emoji}-${el.top}`}
          className={`absolute ${el.size} select-none pointer-events-none`}
          style={{
            top: el.top,
            left: "left" in el ? el.left : undefined,
            right: "right" in el ? el.right : undefined,
            animation: `float 4s ease-in-out ${el.delay} infinite`,
            opacity: 0.25,
            filter: "grayscale(0.3)",
          }}
          aria-hidden
        >
          {el.emoji}
        </div>
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        {/* Eyebrow badge */}
        <div className="fade-in-up" style={{ animationDelay: "0.05s" }}>
          <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.25em] text-accent-gold mb-6 px-5 py-2 rounded-full border border-accent/30 bg-white/5 backdrop-blur-md">
            <span
              className="w-1.5 h-1.5 rounded-full bg-accent-gold"
              style={{ animation: "pulse 2s ease-in-out infinite" }}
            />
            Dehradun's Finest Dining
            <span
              className="w-1.5 h-1.5 rounded-full bg-accent-gold"
              style={{ animation: "pulse 2s ease-in-out 1s infinite" }}
            />
          </span>
        </div>

        {/* Restaurant name */}
        <h1
          className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[0.92] tracking-tight mb-4 fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          The Queen's
          <br />
          <span className="text-accent-gold italic relative inline-block">
            Cafe
            <span
              className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent-gold to-transparent opacity-60"
              aria-hidden
            />
          </span>{" "}
          <span className="text-white/90">Restaurant</span>
        </h1>

        {/* Hindi subtitle */}
        <p
          className="font-body text-sm sm:text-base text-white/50 mb-5 tracking-wider fade-in-up"
          style={{ animationDelay: "0.3s" }}
          lang="hi"
        >
          थे क्वीन&apos;स कैफे रेस्टोरेंट
        </p>

        {/* Tagline */}
        <p
          className="font-display text-xl sm:text-2xl lg:text-3xl text-accent-gold italic mb-10 fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          "Where Taste Meets Royalty"
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 fade-in-up"
          style={{ animationDelay: "0.55s" }}
        >
          <button
            type="button"
            onClick={() => scrollTo("#menu")}
            className="group relative inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-body font-semibold text-base overflow-hidden transition-smooth shadow-elevated"
            style={{
              background: "oklch(var(--accent))",
              color: "oklch(var(--accent-foreground))",
            }}
            data-ocid="hero.view_menu_button"
          >
            <span className="relative z-10 flex items-center gap-2.5">
              🍽️ View Menu
              <span className="transition-smooth group-hover:translate-x-0.5">
                →
              </span>
            </span>
            <span
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth"
              style={{
                background: "oklch(calc(var(--accent-l, 0.65) + 0.05) 0.15 55)",
              }}
              aria-hidden
            />
          </button>

          <a
            href="tel:+917060222486"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white/10 text-white font-body font-semibold text-base border border-white/25 backdrop-blur-sm hover:bg-white/20 transition-smooth"
            data-ocid="hero.order_now_button"
          >
            📞 Order Now
          </a>
        </div>

        {/* Rating pill */}
        <div
          className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white/8 backdrop-blur-md border border-white/15 fade-in-up"
          style={{ animationDelay: "0.7s" }}
          data-ocid="hero.rating_badge"
        >
          <div
            className="flex items-center gap-0.5"
            aria-label="4.6 out of 5 stars"
          >
            {[1, 2, 3, 4].map((i) => (
              <span key={i} className="text-yellow-400 text-sm" aria-hidden>
                ★
              </span>
            ))}
            <span className="text-yellow-400/50 text-sm" aria-hidden>
              ★
            </span>
          </div>
          <div className="w-px h-4 bg-white/20" aria-hidden />
          <span className="font-body text-sm font-bold text-white">4.6</span>
          <span className="font-body text-xs text-white/55">
            467 Google Reviews
          </span>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => scrollTo("#about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-white/50 hover:text-white transition-smooth group"
        aria-label="Scroll to About section"
        data-ocid="hero.scroll_down_button"
      >
        <span className="font-body text-[10px] uppercase tracking-[0.2em] group-hover:text-accent-gold transition-smooth">
          Explore
        </span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>

      {/* Slide indicators */}
      <div
        className="absolute bottom-8 right-6 z-10 flex flex-col gap-2"
        role="tablist"
        aria-label="Hero slides"
      >
        {SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={i === currentSlide}
            onClick={() => {
              setCurrentSlide(i);
              setTransitioning(false);
            }}
            className="w-1 rounded-full transition-all duration-400"
            style={{
              height: i === currentSlide ? "2rem" : "0.75rem",
              background:
                i === currentSlide
                  ? "oklch(var(--accent))"
                  : "rgba(255,255,255,0.35)",
            }}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Bottom vignette */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent, oklch(0.97 0.01 60 / 0.15))",
        }}
        aria-hidden
      />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-12px) rotate(3deg); }
          66% { transform: translateY(-6px) rotate(-2deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
      `}</style>
    </section>
  );
}
