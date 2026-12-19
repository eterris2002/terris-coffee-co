import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CoffeeCard from "./CoffeeCard";
import { ALL_COFFEES } from "../data/coffees";

const QUESTIONS = [
  {
    id: "brew",
    step: "01",
    prompt: "How do you usually brew at home?",
    hint: "We match extraction style to body and clarity.",
    options: [
      {
        value: "espresso",
        title: "Espresso or Moka Pot",
        desc: "Concentrated, rich, and velvety with sweet crema.",
      },
      {
        value: "filter",
        title: "Pour-Over or Filter",
        desc: "Clean, aromatic, and expressive in the cup.",
      },
      {
        value: "immersion",
        title: "Cafetière or Aeropress",
        desc: "Rounded, full-bodied, and comforting.",
      },
      {
        value: "any",
        title: "I Mix It Up",
        desc: "Looking for versatile roasts that brew well any way.",
      },
    ],
  },
  {
    id: "milk",
    step: "02",
    prompt: "How do you take your coffee?",
    hint: "Milk pairs best with deeper caramel and chocolate notes.",
    options: [
      {
        value: "black",
        title: "Black",
        desc: "Let the origin's fruit, florals, and nuance lead.",
      },
      {
        value: "milk",
        title: "With Milk or Oat Milk",
        desc: "Lattes, flat whites, or a generous splash of milk.",
      },
      {
        value: "both",
        title: "A Bit of Both",
        desc: "Depends on the time of day.",
      },
    ],
  },
  {
    id: "flavour",
    step: "03",
    prompt: "Which flavour profile appeals most?",
    hint: "Choose the tasting notes you gravitate toward.",
    options: [
      {
        value: "chocolate",
        title: "Chocolate, Caramel & Nuts",
        desc: "Classic, sweet, and deeply satisfying.",
      },
      {
        value: "fruity",
        title: "Bright, Fruity & Floral",
        desc: "Berry, citrus zest, and lively acidity.",
      },
      {
        value: "spiced",
        title: "Deep, Spiced & Earthy",
        desc: "Heavy body, dark cocoa, cedar, and warm spice.",
      },
      {
        value: "delicate",
        title: "Smooth, Crisp & Refined",
        desc: "Silky texture, gentle sweetness, and clean finish.",
      },
    ],
  },
  {
    id: "roast",
    step: "04",
    prompt: "What roast intensity do you prefer?",
    hint: "Lighter roasts highlight brightness; darker roasts bring body.",
    options: [
      {
        value: "light",
        title: "Light-Medium & Lively",
        desc: "Crisp acidity with vibrant origin character.",
      },
      {
        value: "medium",
        title: "Medium & Balanced",
        desc: "The sweet spot of smoothness and flavour clarity.",
      },
      {
        value: "dark",
        title: "Medium-Dark & Bold",
        desc: "Low acidity, syrupy mouthfeel, and rich finish.",
      },
    ],
  },
  {
    id: "caffeine",
    step: "05",
    prompt: "What are you shopping for today?",
    hint: "Helps us balance daily staples, rare lots, and decaf.",
    options: [
      {
        value: "everyday",
        title: "Everyday Drinking",
        desc: "Dependable, balanced bags for your daily routine.",
      },
      {
        value: "special",
        title: "Something Distinctive",
        desc: "Standout single origins and rare reserves to savour.",
      },
      {
        value: "decaf",
        title: "Decaf",
        desc: "Full flavour without the caffeine kick.",
      },
    ],
  },
];

const ROAST_TARGET = { light: 2, medium: 3, dark: 4 };

const BREW_LABEL = {
  espresso: "Great for espresso",
  filter: "Built for filter clarity",
  immersion: "Rich in cafetière & Aeropress",
};

const FLAVOUR_LABEL = {
  chocolate: "Chocolate & nutty profile",
  fruity: "Bright fruity notes",
  spiced: "Deep spiced body",
  delicate: "Smooth, refined cup",
};

function getRecommendations(answers) {
  const targetRoast = ROAST_TARGET[answers.roast] || 3;

  const scored = ALL_COFFEES.map((coffee) => {
    const q = coffee.quiz;
    let score = 0;
    const reasons = [];

    // 1. Brew method
    if (answers.brew === "any") {
      score += q.brews.length >= 3 ? 2.5 : 1;
      if (q.brews.length >= 3) reasons.push("Versatile across brewers");
    } else if (q.brews.includes(answers.brew)) {
      score += 3.5;
      reasons.push(BREW_LABEL[answers.brew]);
    }

    // 2. Milk preference
    if (q.milk.includes(answers.milk)) {
      score += 2.5;
      if (answers.milk === "milk") reasons.push("Cuts cleanly through milk");
      else if (answers.milk === "black") reasons.push("Shines served black");
    }

    // 3. Flavour profile
    if (q.flavours[0] === answers.flavour) {
      score += 4.5;
      reasons.push(FLAVOUR_LABEL[answers.flavour]);
    } else if (q.flavours.includes(answers.flavour)) {
      score += 2;
    }

    // 4. Roast level
    const roastDiff = Math.abs(coffee.roastLevel - targetRoast);
    if (roastDiff === 0) {
      score += 3;
      reasons.push(`${coffee.roast} roast`);
    } else if (roastDiff === 1) {
      score += 1;
    }

    // 5. Caffeine / occasion
    if (answers.caffeine === "decaf") {
      if (coffee.badge === "Decaf") {
        score += 20;
        reasons.unshift("Chemical-free Mountain Water decaf");
      } else if (q.gentle) {
        score += 1.5;
      }
    } else {
      if (coffee.badge === "Decaf") {
        score -= 10;
      } else if (answers.caffeine === "special") {
        if (q.tier === "special") {
          score += 3.5;
          reasons.push(
            coffee.badge === "Rare Reserve"
              ? "Rare reserve highlight"
              : "Distinctive single-origin lot"
          );
        }
      } else if (answers.caffeine === "everyday") {
        if (q.tier === "everyday") {
          score += 2.5;
          reasons.push("Dependable daily cup");
        }
        if (coffee.badge === "Rare Reserve") {
          score -= 3;
        }
      }
    }

    return {
      coffee,
      score,
      reasons: reasons.slice(0, 2),
    };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 3);
}

export default function CoffeeQuiz({ onSwitchToMap }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUESTIONS[stepIndex];

  const results = useMemo(() => {
    if (!completed) return [];
    return getRecommendations(answers);
  }, [answers, completed]);

  const handleSelect = (value) => {
    const nextAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(nextAnswers);

    if (stepIndex < QUESTIONS.length - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleBack = () => {
    if (stepIndex > 0) setStepIndex(stepIndex - 1);
  };

  const handleReset = () => {
    setAnswers({});
    setStepIndex(0);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className="quiz-results">
        <div className="quiz-results-header">
          <div>
            <p className="eyebrow">Your Curated Selection</p>
            <h2>Three Coffees Matched to Your Taste</h2>
            <p className="quiz-results-sub">
              {answers.caffeine === "decaf"
                ? "Your #1 pick is our Mountain Water decaf, paired with two smooth caffeinated profiles that match your flavour preferences."
                : "Ranked from closest match to a complementary roast worth exploring. Select any coffee to pick your bag size and grind."}
            </p>
          </div>
          <div className="quiz-results-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleReset}
            >
              Retake Quiz
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onSwitchToMap}
            >
              Explore World Map
            </button>
          </div>
        </div>

        <div className="roast-grid">
          {results.map((item, idx) => {
            const rankLabel =
              idx === 0
                ? answers.caffeine === "decaf"
                  ? "01 · Decaf Match"
                  : "01 · Best Match"
                : idx === 1
                ? answers.caffeine === "decaf"
                  ? "02 · Similar Caffeinated Profile"
                  : "02 · Runner-Up"
                : answers.caffeine === "decaf"
                ? "03 · Similar Caffeinated Profile"
                : "03 · Worth Exploring";

            return (
              <div key={item.coffee.id} className="quiz-match-wrap">
                <div className="quiz-match-banner">
                  <span className="quiz-rank">{rankLabel}</span>
                  {item.reasons.length > 0 && (
                    <span className="quiz-reason">
                      {item.reasons.join(" · ")}
                    </span>
                  )}
                </div>
                <CoffeeCard coffee={item.coffee} />
              </div>
            );
          })}
        </div>

        <div className="quiz-footer-cta">
          <span>Want to browse the entire lineup?</span>
          <Link to="/store" className="card-link">
            View all 17 coffees →
          </Link>
        </div>
      </div>
    );
  }

  const progress = ((stepIndex + 1) / QUESTIONS.length) * 100;

  return (
    <div className="quiz-shell">
      <div className="quiz-topbar">
        <span className="quiz-step-label">
          Question {currentQuestion.step} of 0{QUESTIONS.length}
        </span>
        <div className="quiz-progress-track" aria-hidden="true">
          <div
            className="quiz-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="quiz-body">
        <h2>{currentQuestion.prompt}</h2>
        <p className="quiz-hint">{currentQuestion.hint}</p>

        <div className="quiz-options">
          {currentQuestion.options.map((opt) => {
            const selected = answers[currentQuestion.id] === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                className={`quiz-option ${selected ? "selected" : ""}`}
                onClick={() => handleSelect(opt.value)}
              >
                <span className="quiz-option-title">{opt.title}</span>
                <span className="quiz-option-desc">{opt.desc}</span>
              </button>
            );
          })}
        </div>

        <div className="quiz-nav">
          <button
            type="button"
            className="quiz-back-btn"
            onClick={handleBack}
            disabled={stepIndex === 0}
          >
            ← Previous Question
          </button>
        </div>
      </div>
    </div>
  );
}