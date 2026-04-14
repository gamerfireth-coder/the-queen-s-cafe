import { Layout } from "@/components/Layout";
import { Navbar } from "@/components/Navbar";
import { Suspense, lazy } from "react";

const HeroSection = lazy(() =>
  import("@/pages/sections/HeroSection").then((m) => ({
    default: m.HeroSection,
  })),
);
const AboutSection = lazy(() =>
  import("@/pages/sections/AboutSection").then((m) => ({
    default: m.AboutSection,
  })),
);
const MenuSection = lazy(() =>
  import("@/pages/sections/MenuSection").then((m) => ({
    default: m.MenuSection,
  })),
);
const GallerySection = lazy(() =>
  import("@/pages/sections/GallerySection").then((m) => ({
    default: m.GallerySection,
  })),
);
const ReviewsSection = lazy(() =>
  import("@/pages/sections/ReviewsSection").then((m) => ({
    default: m.ReviewsSection,
  })),
);
const ServicesSection = lazy(() =>
  import("@/pages/sections/ServicesSection").then((m) => ({
    default: m.ServicesSection,
  })),
);
const LocationSection = lazy(() =>
  import("@/pages/sections/LocationSection").then((m) => ({
    default: m.LocationSection,
  })),
);
const ContactSection = lazy(() =>
  import("@/pages/sections/ContactSection").then((m) => ({
    default: m.ContactSection,
  })),
);
const FooterSection = lazy(() =>
  import("@/pages/sections/FooterSection").then((m) => ({
    default: m.FooterSection,
  })),
);

function SectionSkeleton() {
  return <div className="h-96 bg-muted/20 animate-pulse" />;
}

export default function App() {
  return (
    <Layout>
      <Navbar />
      <main id="main-content">
        <Suspense fallback={<SectionSkeleton />}>
          <HeroSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <AboutSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <MenuSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <GallerySection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <ReviewsSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <ServicesSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <LocationSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <ContactSection />
        </Suspense>
        <Suspense fallback={<div className="h-48 bg-muted/20 animate-pulse" />}>
          <FooterSection />
        </Suspense>
      </main>
    </Layout>
  );
}
