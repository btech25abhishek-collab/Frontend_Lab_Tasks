
import { Heart, MapPin, Star } from "lucide-react";

function DestinationCard({ destination, isSaved, onToggleWishlist }) {
  return (
    <article className="destination-card">
      <div className="destination-image">
        <img src={destination.image} alt={destination.name} />

        <button
          className={`heart-btn ${isSaved ? "saved" : ""}`}
          onClick={() => onToggleWishlist(destination.id)}
          aria-label="Toggle wishlist"
        >
          <Heart size={19} fill={isSaved ? "currentColor" : "none"} />
        </button>

        <span className="category-tag">{destination.category}</span>
      </div>

      <div className="destination-info">
        <div className="destination-heading">
          <h3>{destination.name}</h3>
          <span><Star size={15} fill="currentColor" /> {destination.rating}</span>
        </div>

        <p><MapPin size={15} /> {destination.country}</p>
        <p className="destination-description">{destination.description}</p>

        <div className="destination-footer">
          <div>
            <small>Estimated budget</small>
            <strong>₹{destination.price.toLocaleString("en-IN")}</strong>
          </div>
          <span>{destination.days} days</span>
        </div>
      </div>
    </article>
  );
}

export default DestinationCard;
