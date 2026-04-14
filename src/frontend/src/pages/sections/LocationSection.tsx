import { Container, Section, SectionHeading } from "@/components/Layout";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

const MAP_EMBED_URL =
  "https://www.google.com/maps?q=Doon+University+Rd,+next+to+Yash+Vatika,+Tehri+Nagar,+Ajabpur+Kalan,+Dehradun,+Uttarakhand+248121&output=embed";

const MAPS_LINK =
  "https://www.google.com/maps/search/The+Queen's+Cafe+Restaurant+Dehradun";

export function LocationSection() {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>();

  return (
    <Section id="location" variant="muted" className="py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Where to Find Us"
          title="Find Us"
          subtitle="Conveniently located near Doon University — easy to find, impossible to forget."
        />

        <div ref={ref} className="grid lg:grid-cols-5 gap-8 items-stretch">
          {/* Left: Info column */}
          <div
            className="lg:col-span-2 flex flex-col gap-4"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0)" : "translateX(-28px)",
              transition: "opacity 0.7s ease, transform 0.7s ease",
            }}
          >
            {/* Info card */}
            <div className="flex-1 bg-card rounded-2xl border border-border shadow-card p-6 space-y-5">
              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0 mt-0.5 text-xl">
                  📍
                </div>
                <div>
                  <p className="font-body text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                    Address
                  </p>
                  <p className="font-body text-sm text-foreground leading-relaxed">
                    Doon University Rd, next to Yash Vatika,
                    <br />
                    Tehri Nagar, Ajabpur Kalan,
                    <br />
                    Dehradun, Uttarakhand 248121
                  </p>
                </div>
              </div>

              <div className="border-t border-border" />

              {/* Hours */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0 text-xl">
                  🕐
                </div>
                <div>
                  <p className="font-body text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                    Opening Hours
                  </p>
                  <p className="font-body text-sm text-foreground font-medium">
                    Monday – Sunday
                  </p>
                  <p className="font-body text-sm text-foreground">
                    11:00 AM – 11:00 PM
                  </p>
                  <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-accent/15 font-body text-xs text-accent-gold font-semibold">
                    Open All Week
                  </span>
                </div>
              </div>

              <div className="border-t border-border" />

              {/* Phone */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0 text-xl">
                  📞
                </div>
                <div>
                  <p className="font-body text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                    Phone
                  </p>
                  <a
                    href="tel:+917060222486"
                    className="font-body text-sm font-semibold text-foreground hover:text-accent-gold transition-smooth"
                    data-ocid="location.phone_link"
                  >
                    +91 70602 22486
                  </a>
                </div>
              </div>
            </div>

            {/* Directions button */}
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl bg-primary text-primary-foreground font-body text-sm font-semibold hover:bg-accent hover:text-accent-foreground transition-smooth shadow-card"
              data-ocid="location.directions_button"
            >
              🗺️ Get Directions on Google Maps
            </a>
          </div>

          {/* Right: Map */}
          <div
            className="lg:col-span-3 rounded-2xl overflow-hidden shadow-elevated border border-border min-h-[360px]"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0)" : "translateX(28px)",
              transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
            }}
          >
            <iframe
              src={MAP_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0, display: "block", minHeight: "360px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="The Queen's Cafe Restaurant location on Google Maps"
              data-ocid="location.map_embed"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
