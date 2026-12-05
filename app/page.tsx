"use client";

import { useMemo, useState } from "react";

type Question = { prompt: string; options: string[]; answer: number; explanation: string };

const questionBank: Record<string, Question[]> = {
  Physics: [
    { prompt: "A body is projected vertically upward with speed u. What is its velocity at the highest point?", options: ["u", "g", "0", "Cannot be determined"], answer: 2, explanation: "At the highest point, the body momentarily comes to rest before changing direction, so its instantaneous velocity is zero." },
    { prompt: "The dimensional formula of impulse is the same as that of…", options: ["Force", "Momentum", "Power", "Work"], answer: 1, explanation: "Impulse = force × time = change in momentum, so it has the dimensions of momentum." },
    { prompt: "For a projectile launched at 45° on level ground, the horizontal range is…", options: ["Maximum", "Zero", "Half the maximum", "Independent of speed"], answer: 0, explanation: "For a fixed launch speed, R = u² sin(2θ)/g. This is maximum when sin(2θ) = 1, or θ = 45°." },
  ],
  Chemistry: [
    { prompt: "Which quantum number determines the shape of an orbital?", options: ["Principal (n)", "Azimuthal (l)", "Magnetic (mₗ)", "Spin (mₛ)"], answer: 1, explanation: "The azimuthal quantum number l determines the subshell and the shape of the orbital." },
    { prompt: "The pH of a neutral aqueous solution at 25°C is…", options: ["0", "5", "7", "14"], answer: 2, explanation: "At 25°C, a neutral solution has equal [H⁺] and [OH⁻] of 10⁻⁷ M, giving pH 7." },
    { prompt: "Which of these is a noble gas?", options: ["Nitrogen", "Chlorine", "Argon", "Hydrogen"], answer: 2, explanation: "Argon is a group 18 element and has a filled valence shell." },
  ],
  Mathematics: [
    { prompt: "If f(x) = x², then f′(x) is…", options: ["x", "2x", "x²", "2"], answer: 1, explanation: "Using the power rule d(xⁿ)/dx = nxⁿ⁻¹, the derivative of x² is 2x." },
    { prompt: "The value of sin²θ + cos²θ is…", options: ["0", "1", "2", "Depends on θ"], answer: 1, explanation: "This is the fundamental Pythagorean identity in trigonometry." },
    { prompt: "The number of ways to arrange 3 distinct books on a shelf is…", options: ["3", "6", "9", "12"], answer: 1, explanation: "There are 3! = 3 × 2 × 1 = 6 possible arrangements." },
  ],
  Biology: [
    { prompt: "The site of photosynthesis in plant cells is the…", options: ["Mitochondrion", "Chloroplast", "Ribosome", "Nucleus"], answer: 1, explanation: "Chloroplasts contain chlorophyll and the machinery required for photosynthesis." },
    { prompt: "Which molecule carries genetic information in most organisms?", options: ["ATP", "DNA", "Glucose", "Lipid"], answer: 1, explanation: "DNA stores hereditary information in most living organisms." },
    { prompt: "The functional unit of the kidney is the…", options: ["Neuron", "Alveolus", "Nephron", "Villus"], answer: 2, explanation: "The nephron filters blood and forms urine; it is the kidney's functional unit." },
  ],
};

const subjects = [
  { name: "Physics", icon: "◉", color: "peach", chapters: "12 chapters", progress: 68, topic: "Laws of Motion" },
  { name: "Chemistry", icon: "⌬", color: "lavender", chapters: "10 chapters", progress: 42, topic: "Chemical Bonding" },
  { name: "Mathematics", icon: "∑", color: "mint", chapters: "16 chapters", progress: 81, topic: "Limits & Derivatives" },
  { name: "Biology", icon: "❋", color: "yellow", chapters: "14 chapters", progress: 56, topic: "Cell: The Unit of Life" },
];

export default function Home() {
  const [exam, setExam] = useState("JEE Main");
  const [activeNav, setActiveNav] = useState("Overview");
  const [activeSubject, setActiveSubject] = useState("Physics");
  const [quizOpen, setQuizOpen] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [query, setQuery] = useState("");

  const filteredSubjects = useMemo(() => subjects.filter((subject) => `${subject.name} ${subject.topic}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const questions = questionBank[activeSubject];
  const question = questions[questionIndex];

  function startQuiz(subject = activeSubject) {
    setActiveSubject(subject);
    setQuestionIndex(0);
    setSelected(null);
    setRevealed(false);
    setFinished(false);
    setQuizOpen(true);
  }

  function nextQuestion() {
    if (questionIndex === questions.length - 1) setFinished(true);
    else {
      setQuestionIndex((index) => index + 1);
      setSelected(null);
      setRevealed(false);
    }
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home" aria-label="Udaan home"><span className="brand-mark">u</span><span>udaan<span className="brand-dot">.</span></span></a>
        <div className="side-label">LEARN</div>
        <nav className="nav-list" aria-label="Main navigation">
          {[ ["▦", "Overview"], ["▤", "My learning"], ["◷", "Practice tests"], ["▣", "Previous papers"] ].map(([icon, label]) => (
            <button key={label} onClick={() => setActiveNav(label)} className={`nav-item ${activeNav === label ? "active" : ""}`}><span className="nav-icon">{icon}</span>{label}{label === "Practice tests" && <span className="nav-badge">3</span>}</button>
          ))}
        </nav>
        <div className="side-label tools-label">YOUR TOOLS</div>
        <nav className="nav-list">
          {[ ["♡", "Saved questions"], ["▧", "Study planner"] ].map(([icon, label]) => <button key={label} onClick={() => setActiveNav(label)} className={`nav-item ${activeNav === label ? "active" : ""}`}><span className="nav-icon">{icon}</span>{label}</button>)}
        </nav>
        <div className="sidebar-spacer" />
        <div className="streak-card"><div className="streak-icon">✦</div><div><strong>7 day streak!</strong><p>You’re building a great habit.</p></div><span className="streak-arrow">↗</span></div>
        <button className="profile-row" onClick={() => setActiveNav("My profile")}><span className="avatar">A</span><span className="profile-info"><strong>Hey, Aditi</strong><small>Class 12 · CBSE</small></span><span className="more">···</span></button>
      </aside>

      <section className="main-area" id="home">
        <header className="topbar"><div className="breadcrumb">Your learning space <span>/</span> <strong>{activeNav}</strong></div><div className="top-actions"><label className="exam-select-label" htmlFor="exam-select">PREPARING FOR</label><select id="exam-select" value={exam} onChange={(event) => setExam(event.target.value)}><option>JEE Main</option><option>JEE Advanced</option><option>NEET</option><option>CBSE Class 12</option><option>CBSE Class 11</option></select><button className="notification" aria-label="Notifications">♧<i /></button></div></header>

        <div className="content-wrap">
          <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-star">✳</span> WEDNESDAY, 12 MARCH 2025</div><h1>{activeNav === "Overview" ? <>Small steps, <span>big dreams.</span></> : <>{activeNav}<span className="heading-period">.</span></>}</h1><p className="welcome-subtitle">You’re doing better than you think. Let’s keep the momentum going.</p></div><button className="primary-button" onClick={() => startQuiz()}>Start a quick test <span>↗</span></button></section>

          <section className="stats-grid" aria-label="Your progress">
            <article className="stat-card"><div className="stat-top"><span className="stat-icon icon-mint">◷</span><span className="stat-trend">↗ 12%</span></div><div className="stat-number">24<span>h</span> 35<span>m</span></div><div className="stat-label">Study time <span>this month</span></div><div className="mini-bars" aria-label="Weekly study activity">{[35, 54, 43, 76, 51, 90, 62].map((height, index) => <i key={index} style={{ height: `${height}%` }} className={index === 5 ? "bar-highlight" : ""} />)}</div><div className="chart-days"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div></article>
            <article className="stat-card"><div className="stat-top"><span className="stat-icon icon-lilac">◎</span><span className="stat-caption">OUT OF 100</span></div><div className="stat-number">78<span className="stat-unit">%</span></div><div className="stat-label">Average accuracy</div><div className="thin-progress"><i style={{ width: "78%" }} /></div><div className="stat-foot">You’re <strong>8% above</strong> your last month</div></article>
            <article className="stat-card"><div className="stat-top"><span className="stat-icon icon-peach">✧</span><span className="stat-caption">KEEP IT UP</span></div><div className="stat-number">07 <span className="stat-unit">days</span></div><div className="stat-label">Current study streak</div><div className="week-dots">{["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <span key={index} className={index < 5 ? "done" : ""}>{index < 5 ? "✓" : day}</span>)}</div><div className="stat-foot">One more day to beat your best!</div></article>
          </section>

          <section className="section-heading"><div><div className="eyebrow muted-eyebrow">PICK UP WHERE YOU LEFT OFF</div><h2>Your subjects</h2></div><label className="search-box"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a subject or chapter" aria-label="Find a subject or chapter" /></label></section>
          <section className="subject-grid">
            {filteredSubjects.map((subject) => <article className="subject-card" key={subject.name}><div className="subject-card-top"><span className={`subject-symbol ${subject.color}`}>{subject.icon}</span><button className="card-menu" aria-label={`More ${subject.name} options`}>···</button></div><div className="subject-meta">{subject.chapters.toUpperCase()}</div><h3>{subject.name}</h3><div className="topic-row"><span>↳</span> {subject.topic}</div><div className="subject-progress-label"><span>Course progress</span><strong>{subject.progress}%</strong></div><div className="thin-progress subject-progress"><i style={{ width: `${subject.progress}%` }} /></div><button className="text-action" onClick={() => startQuiz(subject.name)}>Continue learning <span>→</span></button></article>)}
            {filteredSubjects.length === 0 && <div className="empty-state">No subjects match “{query}”. Try another search.</div>}
          </section>

          <section className="bottom-grid"><article className="daily-card"><div className="daily-copy"><div className="eyebrow muted-eyebrow">A LITTLE PRACTICE GOES A LONG WAY</div><h2>Today’s quick<br />challenge<span>.</span></h2><p>10 questions · 15 minutes · {exam}</p><button className="dark-button" onClick={() => startQuiz()}>Take the challenge <span>↗</span></button></div><div className="challenge-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-sun">✳</div><div className="art-card"><span>YOUR<br />NEXT<br />CHAPTER</span><b>✦</b></div><div className="art-spark">✦</div></div></article>
            <article className="plan-card"><div className="plan-header"><div><div className="eyebrow muted-eyebrow">YOUR PLAN</div><h2>On the agenda</h2></div><button className="calendar-button" aria-label="Open calendar">▦</button></div><div className="agenda-list"><div className="agenda-item"><span className="agenda-time">09:00</span><span className="agenda-line mint-line"/><span className="agenda-content"><strong>Revise · Physics</strong><small>Work, Energy & Power</small></span><span className="agenda-check">✓</span></div><div className="agenda-item"><span className="agenda-time">11:30</span><span className="agenda-line lilac-line"/><span className="agenda-content"><strong>Practice · Chemistry</strong><small>Chemical Bonding · 20 Qs</small></span><span className="agenda-arrow">↗</span></div><div className="agenda-item"><span className="agenda-time">16:00</span><span className="agenda-line peach-line"/><span className="agenda-content"><strong>Mock test · Mathematics</strong><small>Calculus fundamentals</small></span><span className="agenda-arrow">↗</span></div></div><button className="view-plan" onClick={() => setActiveNav("Study planner")}>View full study plan <span>→</span></button></article></section>
          <footer className="footer"><span>Made for the dreamers who keep showing up. <b>✳</b></span><span>Udaan · Learn at your own pace</span></footer>
        </div>
      </section>

      {quizOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setQuizOpen(false); }}><section className="quiz-modal" role="dialog" aria-modal="true" aria-labelledby="quiz-title"><button className="modal-close" onClick={() => setQuizOpen(false)} aria-label="Close test">×</button>{finished ? <div className="quiz-finished"><div className="finish-icon">✦</div><div className="eyebrow muted-eyebrow">TEST COMPLETE</div><h2>Nice work. Keep going!</h2><p>You answered {questions.filter((_, index) => index < questions.length).length} practice questions in {activeSubject}.</p><button className="primary-button" onClick={() => setQuizOpen(false)}>Back to dashboard <span>↗</span></button></div> : <><div className="quiz-kicker"><span>{exam} · {activeSubject}</span><span>QUESTION {questionIndex + 1} OF {questions.length}</span></div><div className="quiz-progress"><i style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }} /></div><h2 id="quiz-title">{question.prompt}</h2><div className="answer-list">{question.options.map((option, index) => { const isCorrect = index === question.answer; const isWrong = selected === index && !isCorrect; return <button key={option} onClick={() => { if (!revealed) { setSelected(index); setRevealed(true); } }} disabled={revealed} className={`answer-option ${revealed && isCorrect ? "correct" : ""} ${revealed && isWrong ? "incorrect" : ""}`}><span className="option-letter">{String.fromCharCode(65 + index)}</span>{option}{revealed && isCorrect && <span className="answer-mark">✓</span>}{revealed && isWrong && <span className="answer-mark">×</span>}</button>; })}</div>{revealed && <div className="explanation"><strong>{selected === question.answer ? "That’s right!" : "Let’s learn from it."}</strong><p>{question.explanation}</p></div>}<div className="quiz-footer"><span>{revealed ? "Answer and explanation shown" : "Choose the best answer"}</span><button className="primary-button" disabled={!revealed} onClick={nextQuestion}>{questionIndex === questions.length - 1 ? "Finish test" : "Next question"} <span>→</span></button></div></>}</section></div>}
    </main>
  );
}
