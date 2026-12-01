
import { Compass, Heart } from "lucide-react";

function Navbar({ wishlistCount }) {
  return (
    <nav className="navbar">
      <a href="#" className="logo">
        <Compass size={27} />
        <span>Explore<span className="logo-highlight">X.</span></span>
      </a>

      <div className="nav-links">
        <a href="#destinations">Destinations</a>
        <a href="#planner">Trip Planner</a>
        <a href="#budget">Budget</a>
        <a href="#quiz">Travel Quiz</a>
      </div>

      <a href="#destinations" className="wishlist-link">
        <Heart size={19} />
        Wishlist ({wishlistCount})
      </a>
    </nav>
  );
}

export default Navbar;
