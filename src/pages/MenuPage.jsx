import { useEffect, useMemo, useState } from "react";
import SectionHeader from "../components/venue/SectionHeader";
import { siteConfig } from "../config/siteConfig";
import { groupMenuByCategory, parseMenuCsv } from "../utils/csvMenuParser";

const PREFERRED_CATEGORY_ORDER = [
  "Appetizers",
  "Salads",
  "Soups",
  "Tacos",
  "Entrees",
  "Burgers & Sandwiches",
  "Shareables",
  "Sides",
  "Desserts",
  "Cocktails",
  "Non-Alcoholic",
  "Event Packages",
];

function formatPrice(price) {
  if (!Number.isFinite(price) || price <= 0) return "Staff confirmed";
  return price.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function sortCategories(categories) {
  return [...categories].sort((a, b) => {
    const aIndex = PREFERRED_CATEGORY_ORDER.indexOf(a);
    const bIndex = PREFERRED_CATEGORY_ORDER.indexOf(b);
    if (aIndex === -1 && bIndex === -1) return a.localeCompare(b);
    if (aIndex === -1) return 1;
    if (bIndex === -1) return -1;
    return aIndex - bIndex;
  });
}

export default function MenuPage() {
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    fetch(siteConfig.menuCsv)
      .then((response) => {
        if (!response.ok) throw new Error("Menu CSV could not be loaded.");
        return response.text();
      })
      .then((csvText) => {
        if (isMounted) setItems(parseMenuCsv(csvText));
      })
      .catch((loadError) => {
        if (isMounted) setError(loadError.message || "Unable to load menu.");
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const grouped = useMemo(() => groupMenuByCategory(items), [items]);
  const categories = useMemo(() => sortCategories(Object.keys(grouped)), [grouped]);
  const visibleCategories = activeCategory === "All" ? categories : categories.filter((category) => category === activeCategory);

  return (
    <main className="content-page menu-page">
      <SectionHeader eyebrow="Sample menu" title="Latin-American food, cocktails, and event packages">
        <p>Menu and event package details are sample data for this demo tenant and may be updated by staff.</p>
      </SectionHeader>

      <div className="menu-category-nav" aria-label="Menu categories">
        <button className={activeCategory === "All" ? "active" : ""} onClick={() => setActiveCategory("All")}>All</button>
        {categories.map((category) => (
          <button key={category} className={activeCategory === category ? "active" : ""} onClick={() => setActiveCategory(category)}>
            {category}
          </button>
        ))}
      </div>

      {error ? <div className="form-error">{error}</div> : null}
      {!error && !items.length ? <div className="loading-panel">Loading menu...</div> : null}

      <div className="menu-sections">
        {visibleCategories.map((category) => (
          <section key={category} className={category === "Event Packages" ? "menu-section event-package-section" : "menu-section"}>
            <div className="menu-section-heading">
              <h2>{category}</h2>
              {category === "Event Packages" ? <span>Sample private-event package pricing. Staff confirms final details.</span> : null}
            </div>
            <div className="menu-grid">
              {grouped[category].map((item) => (
                <article key={item.id} className="menu-card">
                  <div>
                    <h3>{item.name}</h3>
                    <strong>{formatPrice(item.price)}</strong>
                  </div>
                  <p>{item.description}</p>
                  {item.tags.length ? (
                    <ul className="tag-list">
                      {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                  ) : null}
                  {item.includedSides.length || item.extraChargeSides.length ? (
                    <dl className="menu-details">
                      {item.includedSides.length ? (
                        <>
                          <dt>Included</dt>
                          <dd>{item.includedSides.join(", ")}</dd>
                        </>
                      ) : null}
                      {item.extraChargeSides.length ? (
                        <>
                          <dt>Options</dt>
                          <dd>{item.extraChargeSides.join(", ")}</dd>
                        </>
                      ) : null}
                    </dl>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
