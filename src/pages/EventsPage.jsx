import EventTypeCard from "../components/venue/EventTypeCard";
import SectionHeader from "../components/venue/SectionHeader";

const events = [
  ["Weddings and receptions", "Warm dining, cocktails, and flexible room layouts for intimate receptions and rehearsal dinners."],
  ["Birthday parties", "Vibrant food, margaritas, and semi-private room options for milestone celebrations."],
  ["Corporate events", "A polished but approachable setting for staff dinners, client mixers, and team celebrations."],
  ["Fundraisers", "Flexible layouts for raffles, speeches, passed appetizers, and community gatherings."],
  ["Retirement parties", "Comfortable private dining and reception options for honoring a career."],
  ["Holiday parties", "Seasonal menus, event packages, and cocktail service for year-end gatherings."],
  ["Cocktail receptions", "Bar-forward events with small bites, patio flow, and relaxed guest movement."],
  ["Sports watch parties", "Casual group dining and drinks for fans who want a more elevated watch party."],
  ["Private dining events", "Prix fixe dinners, family-style service, and staff-confirmed package options."],
];

export default function EventsPage() {
  return (
    <main className="content-page">
      <SectionHeader eyebrow="Event types" title="Bring the dinner, reception, or milestone to Agave & Oak">
        <p>Tell us what you are planning, your guest count, and your preferred space. Agave & Oak staff will review availability before confirming.</p>
      </SectionHeader>
      <div className="event-grid">
        {events.map(([title, description]) => <EventTypeCard key={title} title={title} description={description} />)}
      </div>
    </main>
  );
}
