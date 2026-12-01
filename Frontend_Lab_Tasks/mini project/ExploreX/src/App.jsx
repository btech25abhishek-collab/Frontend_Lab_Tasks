
import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DestinationCard from "./components/DestinationCard";
import TripPlanner from "./components/TripPlanner";
import BudgetCalculator from "./components/BudgetCalculator";
import TravelQuiz from "./components/TravelQuiz";
import { destinations } from "./data/destinations";

import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [wishlist, setWishlist] = useState(() => {
    return JSON.parse(localStorage.getItem("explorex-wishlist") || "[]");
  });

  useEffect(() => {
    localStorage.setItem("explorex-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  function toggleWishlist(id) {
    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  const filteredDestinations = destinations.filter((place) => {
    const matchesSearch =
      place.name.toLowerCase().includes(search.toLowerCase()) ||
      place.country.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || place.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Navbar wishlistCount={wishlist.length} />
      <main>
        <Hero />

        <section className="destinations-section" id="destinations">
          <div className="section-heading">
            <span className="eyebrow">CURATED FOR THE CURIOUS</span>
            <h2>Places worth <em>getting lost in.</em></h2>
            <p>Find the destination that feels like your next story.</p>
          </div>

          <div className="destination-controls">
            <div className="search-box">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search destinations or countries..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="category-filters">
              {["All", "Mountains", "Beach", "City", "Heritage"].map((item) => (
                <button
                  key={item}
                  className={category === item ? "active-filter" : ""}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="destination-grid">
            {filteredDestinations.length > 0 ? (
              filteredDestinations.map((place) => (
                <DestinationCard
                  key={place.id}
                  destination={place}
                  isSaved={wishlist.includes(place.id)}
                  onToggleWishlist={toggleWishlist}
                />
              ))
            ) : (
              <p className="empty-message">No destinations found. Try another search.</p>
            )}
          </div>

          {wishlist.length > 0 && (
            <p className="wishlist-note">
              You have saved {wishlist.length} destination(s) to your wishlist.
            </p>
          )}
        </section>

        <TripPlanner />
        <BudgetCalculator />
        <TravelQuiz />
      </main>

      <footer className="footer">
        <h2>ExploreX<span>.</span></h2>
        <p>Collect moments. Discover places. Make memories.</p>
        <small>© 2026 ExploreX — Your journey starts here.</small>
      </footer>
    </>
  );
}

export default App;
