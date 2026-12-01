
import { useState } from "react";
import { Sparkles } from "lucide-react";
import { destinations } from "../data/destinations";

function TripPlanner() {
  const [budget, setBudget] = useState("30000");
  const [days, setDays] = useState("5");
  const [interest, setInterest] = useState("Mountains");
  const [result, setResult] = useState(null);

  function generateTrip(e) {
    e.preventDefault();

    const match = destinations.find(
      (place) =>
        place.category === interest &&
        place.price <= Number(budget) &&
        place.days <= Number(days)
    );

    setResult(match || null);
  }

  return (
    <section className="tool-section" id="planner">
      <div className="section-heading">
        <span className="eyebrow">PLAN SMARTER</span>
        <h2>Your journey, <em>your way.</em></h2>
        <p>Tell us what you love. We'll help you find a destination.</p>
      </div>

      <form className="planner-form" onSubmit={generateTrip}>
        <label>
          Your budget (₹)
          <input
            type="number"
            min="1"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            required
          />
        </label>

        <label>
          Available days
          <select value={days} onChange={(e) => setDays(e.target.value)}>
            <option value="3">3 days</option>
            <option value="5">5 days</option>
            <option value="6">6 days</option>
            <option value="7">7 days</option>
          </select>
        </label>

        <label>
          Your interest
          <select value={interest} onChange={(e) => setInterest(e.target.value)}>
            <option>Mountains</option>
            <option>Beach</option>
            <option>City</option>
            <option>Heritage</option>
          </select>
        </label>

        <button className="primary-btn" type="submit">
          <Sparkles size={18} /> Find my trip
        </button>
      </form>

      {result ? (
        <div className="planner-result">
          <img src={result.image} alt={result.name} />
          <div>
            <span className="eyebrow">YOUR MATCH</span>
            <h3>{result.name}, {result.country}</h3>
            <p>{result.description}</p>
            <strong>Estimated budget: ₹{result.price.toLocaleString("en-IN")}</strong>
          </div>
        </div>
      ) : (
        <p className="planner-hint">
          Choose your preferences and generate your travel suggestion.
        </p>
      )}
    </section>
  );
}

export default TripPlanner;
