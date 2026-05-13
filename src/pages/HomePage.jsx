import { Link } from "react-router-dom";
import { CalendarDays, GlassWater, MapPin, Phone, Sparkles, Utensils } from "lucide-react";
import GalleryGrid from "../components/venue/GalleryGrid";
import SectionHeader from "../components/venue/SectionHeader";
import VenueSpaceCard from "../components/venue/VenueSpaceCard";
import { siteConfig } from "../config/siteConfig";
import { VENUE_AREAS } from "../config/venueAreas";

const highlights = [
  ["Latin-American cuisine", Utensils],
  ["Craft cocktail bar", GlassWater],
  ["Private event packages", CalendarDays],
  ["Downtown Bakersfield", Sparkles],
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-media" />
        <div className="hero-content">
          <p>Latin-American cuisine + private events</p>
          <h1>Host your next event at Agave & Oak.</h1>
          <span>
            Latin-American cuisine, craft cocktails, warm hospitality, and flexible private-event space in downtown Bakersfield.
          </span>
          <div className="hero-actions">
            <Link className="gold-button" to="/availability">
              <CalendarDays size={18} />
              Check Event Availability
            </Link>
            <Link className="ghost-button" to="/menu">
              <Utensils size={18} />
              View Menu
            </Link>
            <a className="ghost-button" href={siteConfig.phoneHref}>
              <Phone size={18} />
              Call {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="highlight-strip">
        {highlights.map(([label, Icon]) => (
          <div key={label}>
            <Icon />
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className="page-section">
        <SectionHeader eyebrow="Event-ready restaurant" title="A polished sample tenant for private events">
          <p>Birthdays, corporate parties, fundraisers, wedding receptions, cocktail nights, private dining, holiday parties, and relaxed patio gatherings.</p>
        </SectionHeader>
        <div className="space-grid">
          {VENUE_AREAS.map((area) => <VenueSpaceCard key={area.id} area={area} />)}
        </div>
      </section>

      <section className="page-section split-section">
        <div>
          <SectionHeader eyebrow="Menu + events" title="Built to show how Merxus AI connects the front door to the back office" />
          <p className="large-copy">
            Agave & Oak uses the shared Merxus AI booking workflow: public-safe availability, private customer details, staff review, notifications, and calendar sync with the authenticated Merxus portal.
          </p>
          <div className="hero-actions">
            <Link className="small-gold-button" to="/events">Explore event types</Link>
            <Link className="ghost-button" to="/menu">Browse sample menu</Link>
          </div>
        </div>
        <GalleryGrid />
      </section>

      <section className="contact-band">
        <MapPin />
        <div>
          <strong>{siteConfig.address}</strong>
          <span>Ready to test the connection? Submit a request online and review it in Merxus AI.</span>
        </div>
        <Link className="gold-button" to="/request-event">Request Event</Link>
      </section>
    </>
  );
}
