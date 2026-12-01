
import { useState } from "react";
import { Wallet } from "lucide-react";

function BudgetCalculator() {
  const [budget, setBudget] = useState(30000);
  const [hotel, setHotel] = useState(10000);
  const [food, setFood] = useState(5000);
  const [transport, setTransport] = useState(7000);
  const [activities, setActivities] = useState(3000);

  const total = hotel + food + transport + activities;
  const remaining = budget - total;

  return (
    <section className="tool-section budget-section" id="budget">
      <div className="section-heading">
        <span className="eyebrow">TRAVEL WITHOUT SURPRISES</span>
        <h2>Make every rupee <em>count.</em></h2>
        <p>Estimate your trip expenses before you travel.</p>
      </div>

      <div className="budget-layout">
        <div className="budget-inputs">
          <label>
            Total budget: ₹{budget.toLocaleString("en-IN")}
            <input
              type="range"
              min="5000"
              max="200000"
              step="1000"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
            />
          </label>

          {[
            ["Accommodation", hotel, setHotel],
            ["Food", food, setFood],
            ["Transport", transport, setTransport],
            ["Activities", activities, setActivities]
          ].map(([name, value, setter]) => (
            <label key={name}>
              {name}
              <input
                type="number"
                min="0"
                value={value}
                onChange={(e) => setter(Math.max(0, Number(e.target.value)))}
              />
            </label>
          ))}
        </div>

        <div className="budget-summary">
          <Wallet size={28} />
          <span>ESTIMATED EXPENSE</span>
          <h2>₹{total.toLocaleString("en-IN")}</h2>
          <div className="budget-progress">
            <div
              style={{
                width: `${Math.min((total / budget) * 100, 100)}%`
              }}
            />
          </div>
          <p>
            {remaining >= 0
              ? `₹${remaining.toLocaleString("en-IN")} remaining`
              : `₹${Math.abs(remaining).toLocaleString("en-IN")} over budget`}
          </p>
          <strong className={remaining >= 0 ? "within-budget" : "over-budget"}>
            {remaining >= 0 ? "Within your budget" : "Budget exceeded"}
          </strong>
        </div>
      </div>
      <p className="disclaimer">All amounts are illustrative estimates, not live travel prices.</p>
    </section>
  );
}

export default BudgetCalculator;
