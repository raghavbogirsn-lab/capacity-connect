import React, { useState, useEffect } from "react";
import { IMD_RADAR_QUIZ } from "../../data/imdQuizData";
import { useApp } from "../../context/AppContext";
import { 
  Award, 
  Clock, 
  CheckCircle, 
  XCircle, 
  HelpCircle, 
  ChevronRight, 
  RotateCcw, 
  FileText, 
  Sparkles,
  AlertTriangle,
  Info
} from "lucide-react";
import confetti from "canvas-confetti";

export const QuizEngine = () => {
  const { handleSubmitQuiz, setActiveTab, addToast } = useApp();

  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answeredState, setAnsweredState] = useState(false);
  const [explanationOpen, setExplanationOpen] = useState(false);
  
  // Quiz session answers & score tracking
  const [userAnswers, setUserAnswers] = useState({}); // { qId: selectedKey }
  const [timerSeconds, setTimerSeconds] = useState(45);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQ = IMD_RADAR_QUIZ[currentQIndex];

  // 45s countdown timer per question
  useEffect(() => {
    if (answeredState || quizFinished) return;
    if (timerSeconds <= 0) {
      // Auto-submit on time expiration
      handleOptionSelect(null);
      return;
    }

    const timer = setInterval(() => {
      setTimerSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timerSeconds, answeredState, quizFinished]);

  // Option selection
  const handleOptionSelect = (key) => {
    if (answeredState) return;
    setSelectedOption(key);
    setAnsweredState(true);
    setExplanationOpen(true);

    const isCorrect = key === currentQ.correctAnswer;
    setUserAnswers((prev) => ({ ...prev, [currentQ.id]: key }));

    if (isCorrect) {
      addToast("Correct Answer!", `Verified by IMD SOP.`, "success");
    } else {
      addToast("Incorrect Option", `Inspect the explanation drawer for technical derivation.`, "warning");
    }
  };

  // Next question or finish
  const handleNextQuestion = () => {
    if (currentQIndex < IMD_RADAR_QUIZ.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
      setSelectedOption(null);
      setAnsweredState(false);
      setExplanationOpen(false);
      setTimerSeconds(45);
    } else {
      // Calculate final score
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    setQuizFinished(true);
    let correctCount = 0;
    IMD_RADAR_QUIZ.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correctCount += 1;
      }
    });

    const scorePercent = Math.round((correctCount / IMD_RADAR_QUIZ.length) * 100);
    handleSubmitQuiz(scorePercent);

    if (scorePercent >= 90) {
      confetti({ particleCount: 120, spread: 90, origin: { y: 0.5 } });
    }
  };

  // Restart quiz
  const handleRestart = () => {
    setCurrentQIndex(0);
    setSelectedOption(null);
    setAnsweredState(false);
    setExplanationOpen(false);
    setUserAnswers({});
    setTimerSeconds(45);
    setQuizFinished(false);
    addToast("Assessment Reset", "Restarted 15-question IMD DWR Assessment.", "info");
  };

  // Calculate results if finished
  const correctTotal = Object.keys(userAnswers).filter(
    (qId) => userAnswers[qId] === IMD_RADAR_QUIZ.find((q) => q.id === Number(qId))?.correctAnswer
  ).length;
  const finalPercentage = Math.round((correctTotal / IMD_RADAR_QUIZ.length) * 100);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Top Header */}
      <div className="glass-panel" style={{
        padding: "20px 24px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "16px"
      }}>
        <div style={{ minWidth: 0, flex: "1 1 280px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <span className="badge badge-purple">15 VERIFIED QUESTIONS</span>
            <span className="badge badge-cyan">SOURCE-FIRST DESIGN</span>
            <span className="badge badge-emerald">ADAPTIVE DIFFICULTY</span>
          </div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)", marginTop: "4px" }}>
            Real-Time Assessment & IMD Verified Quiz Engine
          </h1>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
            Rigorous evaluation of Doppler radar physics, units (dBZ, m/s, mm/hr), products, and warning criteria with official IMD SOP citations.
          </p>
        </div>

        {/* Question Counter & Timer */}
        {!quizFinished && (
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>QUESTION PROGRESS</div>
              <div className="mono" style={{ fontSize: "1rem", fontWeight: 700, color: "var(--accent-cyan)" }}>
                {currentQIndex + 1} / {IMD_RADAR_QUIZ.length}
              </div>
            </div>

            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 14px",
              background: timerSeconds <= 10 ? "rgba(239, 68, 68, 0.2)" : "var(--bg-card-subtle)",
              border: timerSeconds <= 10 ? "1px solid #EF4444" : "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-full)"
            }}>
              <Clock size={16} color={timerSeconds <= 10 ? "#EF4444" : "var(--accent-primary)"} className={timerSeconds <= 10 ? "animate-pulse-glow" : ""} />
              <span className="mono" style={{ fontSize: "0.95rem", fontWeight: 800, color: timerSeconds <= 10 ? "#EF4444" : "var(--text-primary)" }}>
                {timerSeconds}s
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      {!quizFinished ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))", gap: "24px" }}>
          
          {/* Left Column: Active Question & Options */}
          <div className="glass-panel" style={{ padding: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <span className="badge badge-slate" style={{ fontSize: "0.7rem" }}>
                {currentQ.tier}
              </span>
              <span className="badge badge-cyan" style={{ fontSize: "0.7rem" }}>
                {currentQ.category}
              </span>
            </div>

            {/* Question Text */}
            <h2 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: "1.45", marginBottom: "20px" }}>
              {currentQ.id}. {currentQ.question}
            </h2>

            {/* Options List */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {currentQ.options.map((opt) => {
                const isSelected = selectedOption === opt.key;
                const isCorrect = opt.key === currentQ.correctAnswer;
                let optionStyle = {
                  padding: "14px 16px",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-medium)",
                  background: "var(--bg-card-subtle)",
                  color: "var(--text-primary)",
                  textAlign: "left",
                  cursor: answeredState ? "default" : "pointer",
                  fontSize: "0.86rem",
                  fontWeight: 500,
                  lineHeight: "1.4",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transition: "all var(--transition-fast)"
                };

                if (answeredState) {
                  if (isCorrect) {
                    optionStyle.border = "1.5px solid var(--accent-emerald)";
                    optionStyle.background = "rgba(85, 184, 154, 0.22)";
                    optionStyle.color = "var(--accent-primary)";
                    optionStyle.fontWeight = 600;
                  } else if (isSelected && !isCorrect) {
                    optionStyle.border = "1.5px solid var(--accent-rose)";
                    optionStyle.background = "var(--accent-rose-subtle)";
                    optionStyle.color = "var(--accent-rose)";
                  }
                } else if (isSelected) {
                  optionStyle.border = "1.5px solid var(--accent-primary)";
                  optionStyle.background = "rgba(22, 140, 131, 0.14)";
                }

                return (
                  <button
                    key={opt.key}
                    onClick={() => handleOptionSelect(opt.key)}
                    disabled={answeredState}
                    style={optionStyle}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span className="mono" style={{
                        width: "26px",
                        height: "26px",
                        borderRadius: "50%",
                        background: "var(--bg-surface)",
                        border: "1px solid var(--border-medium)",
                        color: "var(--accent-primary)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                        fontSize: "0.75rem",
                        flexShrink: 0
                      }}>
                        {opt.key}
                      </span>
                      <span>{opt.text}</span>
                    </div>

                    {answeredState && isCorrect && <CheckCircle size={18} color="var(--accent-emerald)" />}
                    {answeredState && isSelected && !isCorrect && <XCircle size={18} color="var(--accent-rose)" />}
                  </button>
                );
              })}
            </div>

            {/* Next / Submit Button */}
            {answeredState && (
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "20px" }}>
                <button
                  onClick={handleNextQuestion}
                  className="btn btn-primary"
                >
                  <span>{currentQIndex < IMD_RADAR_QUIZ.length - 1 ? "Next Question" : "Finalize Assessment"}</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Instant Explanation Drawer with Official Government Citations */}
          <div className="glass-panel" style={{ padding: "24px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
                <Info size={18} color="var(--accent-primary)" />
                <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>
                  Instant SOP Citation & Scientific Explanation
                </h3>
              </div>

              {answeredState ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {/* Status Banner */}
                  <div style={{
                    padding: "10px 14px",
                    borderRadius: "var(--radius-md)",
                    background: selectedOption === currentQ.correctAnswer ? "var(--accent-emerald-subtle)" : "var(--accent-rose-subtle)",
                    border: selectedOption === currentQ.correctAnswer ? "1px solid var(--accent-emerald-border)" : "1px solid var(--accent-rose-border)",
                    fontSize: "0.825rem",
                    fontWeight: 700,
                    color: selectedOption === currentQ.correctAnswer ? "var(--accent-primary)" : "var(--accent-rose)"
                  }}>
                    {selectedOption === currentQ.correctAnswer ? "CORRECT IDENTIFICATION" : "OPERATIONAL REVISION REQUIRED"}
                  </div>

                  {/* Technical Explanation */}
                  <div>
                    <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
                      METEOROLOGICAL PRINCIPLE & DERIVATION
                    </div>
                    <p style={{ fontSize: "0.825rem", color: "var(--text-primary)", lineHeight: "1.5" }}>
                      {currentQ.explanation}
                    </p>
                  </div>

                  {/* Official Government Source Tag */}
                  <div style={{
                    padding: "12px",
                    background: "var(--bg-card-subtle)",
                    border: "1px solid var(--accent-primary-border)",
                    borderRadius: "var(--radius-md)",
                    fontSize: "0.75rem"
                  }}>
                    <div style={{ fontSize: "0.68rem", fontWeight: 700, color: "var(--accent-primary)", marginBottom: "2px" }}>
                      MANDATORY GOVERNMENT SOURCE VERIFICATION
                    </div>
                    <div style={{ color: "var(--text-secondary)", fontStyle: "italic" }}>
                      "{currentQ.sourceCitation}"
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--text-muted)" }}>
                  <HelpCircle size={40} style={{ margin: "0 auto 12px", opacity: 0.4 }} />
                  <p style={{ fontSize: "0.825rem" }}>
                    Select an answer option to reveal the official IMD Standard Operating Procedure (SOP) citation and meteorological explanation.
                  </p>
                </div>
              )}
            </div>

            {/* Compliance Tag at bottom of drawer */}
            <div style={{
              marginTop: "20px",
              padding: "10px 12px",
              background: "var(--bg-card-inset)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-sm)",
              fontSize: "0.72rem",
              color: "var(--text-muted)"
            }}>
              Reward: +50 XP on completion | +25 XP Perfect Quiz Bonus. (Points strictly categorized as XP / Learning Points).
            </div>
          </div>

        </div>
      ) : (
        /* Final Assessment Results View */
        <div className="glass-panel" style={{ padding: "40px 24px", textAlign: "center", maxWidth: "680px", margin: "0 auto", width: "100%" }}>
          <Award size={64} color={finalPercentage >= 90 ? "var(--accent-emerald)" : "var(--accent-cyan)"} style={{ margin: "0 auto 16px" }} />
          
          <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text-primary)" }}>
            IMD Radar Assessment Finalized
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", marginTop: "4px" }}>
            Your operational telemetry diagnostics have been synchronized with your FRAC Competency Radar.
          </p>

          <div className="grid-three-col" style={{
            margin: "24px 0",
            padding: "20px",
            background: "var(--bg-card-subtle)",
            borderRadius: "var(--radius-lg)",
            border: "1px solid var(--border-subtle)",
            gap: "16px"
          }}>
            <div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>ACCURACY SCORE</div>
              <div className="mono" style={{ fontSize: "1.75rem", fontWeight: 800, color: finalPercentage >= 80 ? "var(--accent-emerald)" : "var(--accent-primary)" }}>
                {finalPercentage}%
              </div>
            </div>
            <div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>CORRECT / TOTAL</div>
              <div className="mono" style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text-primary)" }}>
                {correctTotal} / {IMD_RADAR_QUIZ.length}
              </div>
            </div>
            <div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>LEARNING POINTS</div>
              <div className="mono" style={{ fontSize: "1.75rem", fontWeight: 800, color: "#FBBF24" }}>
                +{finalPercentage === 100 ? "75" : "50"} XP
              </div>
            </div>
          </div>

          {finalPercentage >= 90 && (
            <div style={{
              marginBottom: "20px",
              padding: "10px 16px",
              background: "rgba(16, 185, 129, 0.12)",
              border: "1px solid var(--accent-emerald)",
              borderRadius: "var(--radius-md)",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "#34D399",
              fontSize: "0.85rem",
              fontWeight: 700
            }}>
              <Sparkles size={16} />
              <span>Elite Score! "Quiz Ace Badge" Unlocked & Applied to Profile!</span>
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "center", gap: "12px" }}>
            <button onClick={handleRestart} className="btn btn-secondary">
              <RotateCcw size={15} />
              <span>Retake Assessment</span>
            </button>
            <button onClick={() => setActiveTab("competency")} className="btn btn-primary">
              <span>View Updated Radar Chart</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
