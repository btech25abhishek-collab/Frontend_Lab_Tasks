
import { ArrowDown, Globe2 } from "lucide-react";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="eyebrow">
          <Globe2 size={16} />
          YOUR NEXT ADVENTURE STARTS HERE
        </div>

        <h1>
          The world is
          <br />
          waiting <span>for you.</span>
        </h1>

        <p>
          Discover extraordinary destinations, create your
          perfect itinerary and turn your travel dreams into reality.
        </p>

        <a href="#destinations" className="primary-btn">
          Explore destinations <ArrowDown size={18} />
        </a>

        <div className="hero-stats">
          <div><strong>06+</strong><span>Destinations</span></div>
          <div><strong>01</strong><span>Perfect journey</span></div>
          <div><strong>∞</strong><span>Possibilities</span></div>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200"
          alt="Beautiful mountain landscape"
        />
        <div className="image-caption">
          <span>THE WORLD IS YOURS</span>
          <strong>Find your somewhere.</strong>
        </div>
      </div>
    </section>
  );
}

export default Hero;
