import React, { useEffect, useState } from "react";

export interface QuestionOption {
  label: string;
  text: string;
}

interface MultipleChoiceQuestionProps {
  questionId: string;
  question: string;
  options: QuestionOption[];
  correctAnswer: string;
  explanation: string;
  category: string;
}
interface DisplayOption extends QuestionOption {
  displayLabel: string;
}

const shuffleOptions = (options: QuestionOption[]): DisplayOption[] => {
  const shuffled = [...options];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.map((option, index) => ({
    ...option,
    displayLabel: String.fromCharCode(65 + index),
  }));
};

// reset question progress:
/*
localStorage.removeItem("cybersecurity-training-score");
localStorage.removeItem("cybersecurity-training-answers");
*/

// access score anywhere:
/*
const score = Number(
  localStorage.getItem("cybersecurity-training-score") || "0"
);

<div>
  Score: {score} / 5
</div>
*/

let SCORE_KEY = "";
let ANSWERS_KEY = "";

const MultipleChoiceQuestion: React.FC<MultipleChoiceQuestionProps> = ({
  questionId,
  question,
  options,
  correctAnswer,
  explanation,
  category,
}) => {
  switch (category) {
    case "acceptableUse":
      SCORE_KEY = "acceptable-use-score";
      ANSWERS_KEY = "acceptable-use-answers";
      break;

    case "customerService":
      SCORE_KEY = "cs-score";
      ANSWERS_KEY = "cs-answers";
      break;

    case "accessibility":
      SCORE_KEY = "accessibility-score";
      ANSWERS_KEY = "accessibility-answers";
      break;

    case "conflict":
      SCORE_KEY = "conflict-score";
      ANSWERS_KEY = "conflict-answers";
      break;

    case "disc":
      SCORE_KEY = "disc-score";
      ANSWERS_KEY = "disc-answers";
      break;

    case "disc2":
      SCORE_KEY = "disc2-score";
      ANSWERS_KEY = "disc2-answers";
      break;

    case "early":
      SCORE_KEY = "early-score";
      ANSWERS_KEY = "early-answers";
      break;

    case "emergency":
      SCORE_KEY = "emergency-score";
      ANSWERS_KEY = "emergency-answers";
      break;

    case "hazard":
      SCORE_KEY = "hazard-score";
      ANSWERS_KEY = "hazard-answers";
      break;

    case "hsrm":
      SCORE_KEY = "hsrm-score";
      ANSWERS_KEY = "hsrm-answers";
      break;

    case "hsrw":
      SCORE_KEY = "hsrw-score";
      ANSWERS_KEY = "hsrw-answers";
      break;

    case "hswrp":
      SCORE_KEY = "hswrp-score";
      ANSWERS_KEY = "hswrp-answers";
      break;

    case "housekeeping":
      SCORE_KEY = "housekeeping-score";
      ANSWERS_KEY = "housekeeping-answers";
      break;

    case "injury":
      SCORE_KEY = "injury-score";
      ANSWERS_KEY = "injury-answers";
      break;

    case "media":
      SCORE_KEY = "media-score";
      ANSWERS_KEY = "media-answers";
      break;

    case "disconnect":
      SCORE_KEY = "disconnect-score";
      ANSWERS_KEY = "disconnect-answers";
      break;

    case "social":
      SCORE_KEY = "social-score";
      ANSWERS_KEY = "social-answers";
      break;

    case "visitor":
      SCORE_KEY = "visitor-score";
      ANSWERS_KEY = "visitor-answers";
      break;

    case "whistleblower":
      SCORE_KEY = "whistleblower-score";
      ANSWERS_KEY = "whistleblower-answers";
      break;

    case "workplace":
      SCORE_KEY = "workplace-score";
      ANSWERS_KEY = "workplace-answers";
      break;

    case "prof":
      SCORE_KEY = "prof-score";
      ANSWERS_KEY = "prof-answers";
      break;

      
    case "short":
      SCORE_KEY = "short-score";
      ANSWERS_KEY = "short-answers";
      break;

    default:
      SCORE_KEY = "acceptable-use-score";
      ANSWERS_KEY = "acceptable-use-answers";
      break;
  }

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const [displayOptions, setDisplayOptions] = useState<DisplayOption[]>([]);

  useEffect(() => {
    setDisplayOptions(shuffleOptions(options));
  }, [questionId, options]);


  // load only the current answer
  useEffect(() => {
    const storedScore = localStorage.getItem(SCORE_KEY);

    if (storedScore) {
      setScore(Number(storedScore));
    } else {
      setScore(0);
    }

    const storedAnswers = localStorage.getItem(ANSWERS_KEY);

    if (storedAnswers) {
      try {
        const answers = JSON.parse(storedAnswers);

        setSelectedAnswer(answers[questionId] ?? null);
      } catch {
        setSelectedAnswer(null);
      }
    } else {
      setSelectedAnswer(null);
    }
  }, [questionId]);

  const handleAnswer = (answer: string) => {
    // prevent answering the same question multiple times
    if (selectedAnswer !== null) {
      return;
    }

    setSelectedAnswer(answer);

    // get all previously saved answers.
    let answers: Record<string, string> = {};

    const storedAnswers = localStorage.getItem(ANSWERS_KEY);

    if (storedAnswers) {
      try {
        answers = JSON.parse(storedAnswers);
      } catch {
        answers = {};
      }
    }

    // saving current questions answer
    answers[questionId] = answer;

    localStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));

    if (answer === correctAnswer) {
      const currentScore = Number(
        localStorage.getItem(SCORE_KEY) || "0"
      );

      const newScore = currentScore + 1;

      localStorage.setItem(SCORE_KEY, String(newScore));
      setScore(newScore);
    }
  };

  const isAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === correctAnswer;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        padding: "2rem 3rem",
        boxSizing: "border-box",
      }}
    >
      <div>
        <h6
          style={{
            margin: 0,
            color: "#582c83",
          }}
        >
          KNOWLEDGE CHECK
        </h6>

        <div
          style={{
            marginTop: "0.75rem",
            height: "3px",
            width: "100%",
            backgroundColor: "#e2e8f0",
            borderRadius: "2px",
          }}
        />
      </div>

      {/* <div
        style={{
          alignSelf: "flex-end",
          marginTop: "1rem",
          padding: "0.5rem 1rem",
          backgroundColor: "#f2eef7",
          color: "#582c83",
          borderRadius: "8px",
          fontWeight: 700,
        }}
      >
        Score: {score}
      </div> */}

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          maxWidth: "1000px",
          width: "100%",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            color: "#102e5a",
            fontSize: "1rem",
            lineHeight: 1.5,
            marginBottom: "2rem",
          }}
        >
          {question}
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1rem",
          }}
        >
          {displayOptions.map((option) => {
            const isSelected = selectedAnswer === option.label;
            const isCorrectOption = option.label === correctAnswer;

            let backgroundColor = "#ffffff";
            let borderColor = "#e2e8f0";
            let textColor = "#334155";

            if (isAnswered) {
              if (isSelected && isCorrect) {
                backgroundColor = "#dcfce7";
                borderColor = "#22c55e";
                textColor = "#166534";
              } else if (isSelected && !isCorrect) {
                backgroundColor = "#fee2e2";
                borderColor = "#ef4444";
                textColor = "#991b1b";
              } else if (isCorrectOption) {
                backgroundColor = "#dcfce7";
                borderColor = "#22c55e";
                textColor = "#166534";
              }
            }

            return (
              <button
                key={option.label}
                onClick={() => handleAnswer(option.label)}
                disabled={isAnswered}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                  padding: "0.25rem",
                  textAlign: "left",
                  backgroundColor,
                  border: `2px solid ${borderColor}`,
                  borderRadius: "12px",
                  color: textColor,
                  cursor: isAnswered ? "default" : "pointer",
                  fontSize: "0.9rem",
                  lineHeight: 1.5,
                  transition: "all 200ms ease",
                  opacity:
                    isAnswered &&
                    !isSelected &&
                    option.label !== correctAnswer
                      ? 0.7
                      : 1,
                }}
              >
                <span
                  style={{
                    flexShrink: 0,
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    backgroundColor:
                      isAnswered && option.label === correctAnswer
                        ? "#22c55e"
                        : isAnswered && isSelected
                        ? "#ef4444"
                        : "#f2eef7",
                    color:
                      isAnswered &&
                      (option.label === correctAnswer || isSelected)
                        ? "#ffffff"
                        : "#582c83",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                  }}
                >
                  {option.displayLabel}
                </span>

                <span>{option.text}</span>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div
            style={{
              marginTop: "1.5rem",
              padding: "1.25rem 1.5rem",
              borderRadius: "10px",
              backgroundColor: isCorrect ? "#f0fdf4" : "#fef2f2",
              borderLeft: `5px solid ${
                isCorrect ? "#22c55e" : "#ef4444"
              }`,
            }}
          >
            <div
              style={{
                fontSize: "1.2rem",
                fontWeight: 700,
                color: isCorrect ? "#166534" : "#991b1b",
                marginBottom: "0.5rem",
              }}
            >
              {isCorrect ? "✓ Correct!" : "✗ Incorrect"}
            </div>

            <div
              style={{
                color: "#374151",
                lineHeight: 1.6,
              }}
            >
              {explanation}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MultipleChoiceQuestion;
