import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import CountdownTimer from "@/components/countdown-timer";
import AboutSection from "@/components/about-section";
import CountyCards from "@/components/county-cards";
import EventHighlights from "@/components/event-highlights";
import EventDetails from "@/components/event-details";
import FinalCTA from "@/components/final-cta";
import Footer from "@/components/footer";
import { AttendanceProvider } from "@/components/attendance-context";
import { EVENT } from "@/lib/event";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: EVENT.eventName,
  description:
    "A regional gathering of university students from Kakamega, Bungoma, Vihiga, Busia and Trans Nzoia celebrating culture, leadership, networking and unity.",
  startDate: EVENT.targetISO,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  image: ["/images/wusa-student-unity.webp"],
  location: {
    "@type": "Place",
    name: EVENT.venue,
  },
  organizer: {
    "@type": "Organization",
    name: EVENT.organization,
  },
};

export default function Home() {
  return (
    <AttendanceProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <a
        href="#main"
        className="fixed left-4 top-3 z-[120] -translate-y-24 rounded-full bg-gold px-5 py-3 text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-forest-deep transition focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <HeroSection />
        <CountdownTimer />
        <AboutSection />
        <CountyCards />
        <EventHighlights />
        <EventDetails />
        <FinalCTA />
      </main>
      <Footer />
    </AttendanceProvider>
  );
}
