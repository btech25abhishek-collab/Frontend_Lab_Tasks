
import { useState } from "react";
import { Compass } from "lucide-react";

function TravelQuiz() {
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState("");

  const personalities = {
    adventure: "The Adventurer — you love mountains, challenges and discovering the unknown.",
    relaxation: "The Relaxer — peaceful beaches, beautiful views and slow travel are your style.",
    culture: "The Culture Explorer — history, architecture and local traditions inspire you.",
    city: "The City Explorer — you enjoy modern cities, food and exciting experiences."
  };

  function findPersonality() {
    setResult(personalities[answer]);
  }

  return (
    <section className="tool-section quiz-section" id="quiz">
      <div className="section-heading">
        <span className="eyebrow">DISCOVER YOUR TRAVEL STYLE</span>
        <h2>What kind of <em>traveller are you?</em></h2>
        <p>One question. A little insight into your next adventure.</p>
      </div>

      <div className="quiz-card">
        <Compass size={32} />
        <h3>Your ideal holiday sounds like...</h3>

        {[
          ["adventure", "Exploring mountains and trying new adventures"],
          ["relaxation", "Relaxing on a peaceful beach"],
          ["culture", "Discovering historical places and traditions"],
          ["city", "Exploring busy cities and trying new food"]
        ].map(([value, label]) => (
          <label className="quiz-option" key={value}>
            <input
              type="radio"
              name="travelStyle"
              value={value}
              checked={answer === value}
              onChange={(e) => {
                setAnswer(e.target.value);
                setResult("");
              }}
            />
            {label}
          </label>
        ))}

        <button
          className="primary-btn"
          onClick={findPersonality}
          disabled={!answer}
        >
          Discover my travel style
        </button>

        {result && <div className="quiz-result">{result}</div>}
      </div>
    </section>
  );
}

export default TravelQuiz;
