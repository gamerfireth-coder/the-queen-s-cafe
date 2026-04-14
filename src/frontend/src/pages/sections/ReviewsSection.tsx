import { Container, Section } from "@/components/Layout";
import { useStaggeredReveal } from "@/hooks/useIntersectionObserver";
import type { Review } from "@/types/index";

const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Priya Sharma",
    avatar: "P",
    rating: 5,
    date: "2 weeks ago",
    comment:
      "Absolutely loved the Paneer Butter Masala! The ambiance is warm and cozy, perfect for a family dinner. Service was super friendly. Will definitely come back!",
  },
  {
    id: 2,
    name: "Rohit Verma",
    avatar: "R",
    rating: 5,
    date: "1 month ago",
    comment:
      "Best dal makhani I've had in Dehradun. The place has a really nice vibe, not too crowded and the staff is attentive. Great value for money at these prices.",
  },
  {
    id: 3,
    name: "Ananya Singh",
    avatar: "A",
    rating: 4,
    date: "3 weeks ago",
    comment:
      "Tried the cold coffee and peri peri fries — both excellent. The seating is comfortable and the overall vibe is very cafe-like. A bit busy on weekends but worth the wait.",
  },
  {
    id: 4,
    name: "Vikram Chauhan",
    avatar: "V",
    rating: 5,
    date: "2 months ago",
    comment:
      "This cafe is a hidden gem near Doon University. The food quality is consistently good, the presentation is beautiful, and pricing is very reasonable for Dehradun.",
  },
  {
    id: 5,
    name: "Neha Rawat",
    avatar: "N",
    rating: 5,
    date: "1 week ago",
    comment:
      "Visited with my college friends and we all loved it. The chicken tikka masala was rich and flavorful. Portions are generous and the place is spotlessly clean.",
  },
  {
    id: 6,
    name: "Amit Bisht",
    avatar: "A",
    rating: 4,
    date: "6 weeks ago",
    comment:
      "Good food, warm atmosphere. The mango lassi was refreshing. Parking can be a bit tricky but the food and service make it worthwhile.",
  },
  {
    id: 7,
    name: "Kavya Thakur",
    avatar: "K",
    rating: 5,
    date: "3 days ago",
    comment:
      "Finally found a cafe near university that actually serves quality North Indian food at student-friendly prices! The butter chicken and garlic naan combo is unbeatable.",
  },
];

const AVATAR_COLORS = [
  "bg-rose-500",
  "bg-indigo-500",
  "bg-emerald-600",
  "bg-amber-600",
  "bg-violet-500",
  "bg-sky-600",
  "bg-pink-500",
];

function GoogleGIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className="w-5 h-5"
      aria-hidden="true"
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

function StarRating({
  rating,
  size = "sm",
}: { rating: number; size?: "sm" | "lg" }) {
  const starSize = size === "lg" ? "text-xl" : "text-sm";
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`${starSize} ${star <= rating ? "text-yellow-400" : "text-muted-foreground/30"}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function ReviewCard({
  review,
  style,
  index,
}: { review: Review; style: React.CSSProperties; index: number }) {
  const colorClass = AVATAR_COLORS[index % AVATAR_COLORS.length];

  return (
    <div
      style={style}
      className="group flex flex-col gap-4 p-6 rounded-2xl bg-card border border-border hover:shadow-elevated hover:-translate-y-0.5 transition-smooth h-full min-w-[280px] sm:min-w-0"
      data-ocid={`reviews.item.${index + 1}`}
    >
      {/* Top row: stars + date */}
      <div className="flex items-center justify-between">
        <StarRating rating={review.rating} />
        <span className="font-body text-[10px] text-muted-foreground">
          {review.date}
        </span>
      </div>

      {/* Comment */}
      <p className="font-body text-sm text-foreground/80 leading-relaxed italic flex-1">
        "{review.comment}"
      </p>

      {/* Reviewer footer */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-full ${colorClass} flex items-center justify-center text-white font-body text-sm font-bold flex-shrink-0`}
          >
            {review.avatar}
          </div>
          <div>
            <div className="font-body text-sm font-semibold text-foreground leading-tight">
              {review.name}
            </div>
            <div className="font-body text-[10px] text-muted-foreground flex items-center gap-1 mt-0.5">
              Google Review
            </div>
          </div>
        </div>
        <GoogleGIcon />
      </div>
    </div>
  );
}

export function ReviewsSection() {
  const { containerRef, getItemStyle } = useStaggeredReveal(REVIEWS.length);

  return (
    <Section id="reviews" variant="muted" className="py-20 lg:py-28">
      <Container>
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold mb-3 font-body">
            Customer Reviews
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6">
            ⭐ What Our Guests Say
          </h2>

          {/* Aggregate rating badge */}
          <div className="inline-flex flex-wrap items-center justify-center gap-5 px-6 sm:px-8 py-5 bg-card rounded-2xl border border-border shadow-card">
            <div className="text-left">
              <div className="font-display text-5xl font-bold text-accent-gold leading-none">
                4.6
              </div>
              <div className="font-body text-xs text-muted-foreground mt-1 uppercase tracking-wide">
                out of 5
              </div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-border" />
            <div>
              <StarRating rating={5} size="lg" />
              <div className="font-body text-sm text-muted-foreground mt-1">
                Based on <strong className="text-foreground">467</strong> Google
                reviews
              </div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-border" />
            <a
              href="https://www.google.com/maps/search/The+Queen%27s+Cafe+Restaurant+Dehradun"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-body text-xs font-semibold hover:bg-primary/15 transition-smooth"
              data-ocid="reviews.google_link"
            >
              <GoogleGIcon />
              View on Google
            </a>
          </div>
        </div>

        {/* Mobile: horizontal scroll | Desktop: 3-col grid */}
        <div
          ref={containerRef}
          className="
            flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory
            sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0
            lg:grid-cols-3 sm:gap-6
            [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]
          "
        >
          {REVIEWS.map((review, i) => (
            <div
              key={review.id}
              className="snap-start flex-shrink-0 w-[280px] sm:w-auto sm:flex-shrink"
            >
              <ReviewCard review={review} style={getItemStyle(i)} index={i} />
            </div>
          ))}
        </div>

        {/* Scroll hint dots — mobile only */}
        <div
          className="flex items-center justify-center gap-1.5 mt-5 sm:hidden"
          aria-hidden="true"
        >
          {REVIEWS.map((r) => (
            <div key={r.id} className="w-1.5 h-1.5 rounded-full bg-border" />
          ))}
        </div>
      </Container>
    </Section>
  );
}
