import SectionHeader from "../components/venue/SectionHeader";
import VenueSpaceCard from "../components/venue/VenueSpaceCard";
import { VENUE_AREAS } from "../config/venueAreas";

export default function EventSpacesPage() {
  return (
    <main className="content-page">
      <SectionHeader eyebrow="Venue spaces" title="Choose the room that fits the celebration">
        <p>Main Dining Room, Agave Room, and Oak Patio can support private dining, receptions, fundraisers, corporate events, and social gatherings.</p>
      </SectionHeader>
      <div className="space-grid vertical">
        {VENUE_AREAS.map((area) => <VenueSpaceCard key={area.id} area={area} />)}
      </div>
    </main>
  );
}
