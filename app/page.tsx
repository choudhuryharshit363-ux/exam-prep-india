"use client";

import { useEffect, useMemo, useState } from "react";
import { questions, subjectDetails, type Question, type Subject } from "./questions";

type Section = "Overview" | "My learning" | "Practice tests" | "Previous papers" | "Saved questions" | "Study planner";
type Exam = "JEE Main" | "JEE Advanced" | "NEET" | "CBSE Class 11" | "CBSE Class 12";
type SavedState = { completed: number; correct: number; streak: number; savedIds: string[]; completedTasks: string[] };
type AnswerMap = Record<string, number>;
const initialStats: SavedState = { completed: 0, correct: 0, streak: 3, savedIds: [], completedTasks: [] };
const examOptions: Exam[] = ["JEE Main", "JEE Advanced", "NEET", "CBSE Class 11", "CBSE Class 12"];
const navGroups: { title: string; items: { icon: string; label: Section }[] }[] = [
  { title: "STUDY", items: [{ icon: "⌂", label: "Overview" }, { icon: "▤", label: "My learning" }, { icon: "◷", label: "Practice tests" }, { icon: "▣", label: "Previous papers" }] },
  { title: "YOUR SPACE", items: [{ icon: "♡", label: "Saved questions" }, { icon: "▧", label: "Study planner" }] },
];
const plannerSeed = [
  { id: "task-1", time: "09:00", title: "Revise · Physics", detail: "Work, Energy & Power", tone: "mint" },
  { id: "task-2", time: "11:30", title: "Practice · Chemistry", detail: "Chemical Bonding · 20 min", tone: "lilac" },
  { id: "task-3", time: "16:00", title: "Mock test · Mathematics", detail: "Calculus fundamentals", tone: "peach" },
];

function subjectForExam(exam: Exam): Subject[] {
  if (exam === "NEET") return ["Physics", "Chemistry", "Biology"];
  if (exam === "CBSE Class 11" || exam === "CBSE Class 12") return ["Physics", "Chemistry", "Mathematics", "Biology"];
  return ["Physics", "Chemistry", "Mathematics"];
}

function formatTime(seconds: number) {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

export default function Home() {
  const [exam, setExam] = useState<Exam>("JEE Main");
  const [section, setSection] = useState<Section>("Overview");
  const [subject, setSubject] = useState<Subject>("Physics");
  const [search, setSearch] = useState("");
  const [stats, setStats] = useState<SavedState>(initialStats);
  const [ready, setReady] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizMode, setQuizMode] = useState<"practice" | "test">("practice");
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [marked, setMarked] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("udaan-progress-v1");
      if (stored) setStats({ ...initialStats, ...JSON.parse(stored) });
    } catch { /* Start with fresh local progress if saved data is unreadable. */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("udaan-progress-v1", JSON.stringify(stats));
  }, [stats, ready]);

  useEffect(() => {
    if (!quizOpen || quizMode !== "test" || submitted || seconds <= 0) return;
    const timer = window.setInterval(() => setSeconds((value) => value - 1), 1000);
    return () => window.clearInterval(timer);
  }, [quizOpen, quizMode, submitted, seconds]);

  useEffect(() => {
    if (quizOpen && quizMode === "test" && seconds === 0 && !submitted) finishTest();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds, quizOpen, quizMode, submitted]);

  const availableSubjects = subjectForExam(exam);
  const filteredSubjects = useMemo(() => subjectDetails.filter((item) => availableSubjects.includes(item.name) && `${item.name} ${item.next}`.toLowerCase().includes(search.toLowerCase())), [availableSubjects, search]);
  const savedQuestions = questions.filter((item) => stats.savedIds.includes(item.id));
  const activeQuestion = quizQuestions[current];
  const currentScore = quizQuestions.reduce((score, item) => score + (answers[item.id] === item.answer ? 1 : 0), 0);
  const accuracy = stats.completed ? Math.round((stats.correct / stats.completed) * 100) : 0;

  function startQuiz(forSubject: Subject = subject, mode: "practice" | "test" = "practice", source?: Question[]) {
    const bank = source ?? questions.filter((item) => item.subject === forSubject && (item.level === "Foundation" || item.level === exam || exam.startsWith("CBSE")));
    const selectedQuestions = (bank.length ? bank : questions.filter((item) => item.subject === forSubject)).slice(0, mode === "test" ? 10 : 4);
    if (!selectedQuestions.length) {
      setNotice("There are no questions for this selection yet.");
      return;
    }
    setSubject(forSubject);
    setQuizQuestions(selectedQuestions);
    setQuizMode(mode);
    setCurrent(0);
    setAnswers({});
    setMarked([]);
    setSubmitted(false);
    setSeconds(mode === "test" ? Math.max(60, selectedQuestions.length * 90) : 0);
    setQuizOpen(true);
    setNotice("");
  }

  function finishTest() {
    if (submitted || !quizQuestions.length) return;
    const correct = quizQuestions.reduce((score, item) => score + (answers[item.id] === item.answer ? 1 : 0), 0);
    setSubmitted(true);
    setStats((old) => ({ ...old, completed: old.completed + quizQuestions.length, correct: old.correct + correct }));
  }

  function answerQuestion(index: number) {
    if (!activeQuestion || (quizMode === "practice" && answers[activeQuestion.id] !== undefined)) return;
    setAnswers((old) => ({ ...old, [activeQuestion.id]: index }));
    if (quizMode === "practice") setStats((old) => ({ ...old, completed: old.completed + 1, correct: old.correct + (index === activeQuestion.answer ? 1 : 0) }));
  }

  function toggleSaved(id: string) {
    setStats((old) => ({ ...old, savedIds: old.savedIds.includes(id) ? old.savedIds.filter((saved) => saved !== id) : [...old.savedIds, id] }));
  }

  function showSection(next: Section) {
    setSection(next);
    setNotice("");
  }

  function renderQuiz() {
    if (!activeQuestion) return null;
    const selectedAnswer = answers[activeQuestion.id];
    const showAnswer = quizMode === "practice" || submitted;
    const isSaved = stats.savedIds.includes(activeQuestion.id);
    return <div className="overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setQuizOpen(false); }}>
      <section className="quiz-dialog" role="dialog" aria-modal="true" aria-labelledby="question-title">
        <button className="close-button" onClick={() => setQuizOpen(false)} aria-label="Close quiz">×</button>
        <div className="quiz-head"><div><span className="eyebrow">{exam} · {activeQuestion.subject}</span><h2>{quizMode === "test" ? "Mock test" : "Practice session"}</h2></div>{quizMode === "test" && <div className={`timer ${seconds < 60 ? "timer-low" : ""}`} aria-label="Time remaining">◷ {formatTime(seconds)}</div>}</div>
        <div className="quiz-meta"><span>QUESTION {current + 1} OF {quizQuestions.length}</span><span>{activeQuestion.chapter} · {activeQuestion.level}</span></div>
        <div className="progress-track"><i style={{ width: `${((current + 1) / quizQuestions.length) * 100}%` }} /></div>
        {submitted ? <div className="result-banner"><strong>Mock test submitted</strong><span>{currentScore} / {quizQuestions.length} correct · {Math.round(currentScore / quizQuestions.length * 100)}% score</span></div> : null}
        <h3 id="question-title" className="question-text">{activeQuestion.prompt}</h3>
        <div className="option-list">{activeQuestion.options.map((option, index) => {
          const correct = showAnswer && index === activeQuestion.answer;
          const wrong = showAnswer && selectedAnswer === index && index !== activeQuestion.answer;
          return <button key={option} disabled={showAnswer && quizMode === "practice" || submitted} onClick={() => answerQuestion(index)} className={`option ${selectedAnswer === index ? "chosen" : ""} ${correct ? "is-correct" : ""} ${wrong ? "is-wrong" : ""}`}><span className="option-key">{String.fromCharCode(65 + index)}</span>{option}<span className="option-status">{correct ? "✓" : wrong ? "×" : ""}</span></button>;
        })}</div>
        {showAnswer && <div className="explanation"><strong>{selectedAnswer === activeQuestion.answer ? "Correct — nice work!" : selectedAnswer === undefined ? "Solution" : "Review this concept"}</strong><p>{activeQuestion.explanation}</p></div>}
        <div className="quiz-controls"><button className={`quiet-button ${isSaved ? "saved" : ""}`} onClick={() => toggleSaved(activeQuestion.id)}>{isSaved ? "♥ Saved" : "♡ Save question"}</button><div className="control-right"><button className="secondary-button" disabled={current === 0} onClick={() => setCurrent((value) => value - 1)}>← Back</button>{current < quizQuestions.length - 1 ? <button className="primary-button" disabled={!submitted && quizMode === "test" && selectedAnswer === undefined} onClick={() => setCurrent((value) => value + 1)}>{quizMode === "practice" || submitted ? "Next question" : "Next"} →</button> : quizMode === "test" && !submitted ? <button className="primary-button" onClick={finishTest}>Submit test</button> : <button className="primary-button" onClick={() => setQuizOpen(false)}>Finish session ✓</button>}</div></div>
        {quizMode === "test" && !submitted && <div className="question-jump"><span>Question navigator</span>{quizQuestions.map((item, index) => <button key={item.id} aria-label={`Go to question ${index + 1}`} className={`${index === current ? "current" : ""} ${answers[item.id] !== undefined ? "answered" : ""} ${marked.includes(item.id) ? "marked" : ""}`} onClick={() => setCurrent(index)}>{index + 1}</button>)}<button className="mark-review" onClick={() => setMarked((old) => old.includes(activeQuestion.id) ? old.filter((id) => id !== activeQuestion.id) : [...old, activeQuestion.id])}>{marked.includes(activeQuestion.id) ? "Unmark review" : "Mark for review"}</button></div>}
      </section>
    </div>;
  }

  return <main className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#home" onClick={() => showSection("Overview")}><span className="brand-mark">u</span><span>udaan<span className="brand-dot">.</span></span></a>
      {navGroups.map((group) => <div className="nav-group" key={group.title}><div className="side-label">{group.title}</div>{group.items.map((item) => <button key={item.label} className={`nav-item ${section === item.label ? "active" : ""}`} onClick={() => showSection(item.label)}><span className="nav-icon">{item.icon}</span><span>{item.label}</span>{item.label === "Saved questions" && stats.savedIds.length > 0 && <span className="nav-count">{stats.savedIds.length}</span>}</button>)}</div>)}
      <div className="sidebar-spacer" />
      <div className="streak-card"><span className="streak-symbol">✦</span><div><strong>{stats.streak} day streak</strong><p>Keep showing up!</p></div></div>
      <div className="profile-row"><span className="avatar">S</span><span><strong>Your study space</strong><small>Progress saved on this device</small></span></div>
    </aside>

    <section className="main-area" id="home">
      <header className="topbar"><div className="breadcrumb">Your learning space <span>/</span> <strong>{section}</strong></div><div className="top-actions"><label htmlFor="exam-select">PREPARING FOR</label><select id="exam-select" value={exam} onChange={(event) => { const next = event.target.value as Exam; setExam(next); const allowed = subjectForExam(next); if (!allowed.includes(subject)) setSubject(allowed[0]); }} aria-label="Choose your exam">{examOptions.map((option) => <option key={option}>{option}</option>)}</select><span className="top-avatar">S</span></div></header>
      <div className="content-wrap">
        {notice && <div className="notice" role="status">{notice}<button onClick={() => setNotice("")}>×</button></div>}
        {section === "Overview" && <>
          <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-star">✳</span> YOUR STUDY SPACE</div><h1>Small steps, <span>big dreams.</span></h1><p className="welcome-subtitle">A little progress each day adds up to a lot. Ready for today’s session?</p></div><button className="primary-button" onClick={() => startQuiz(subject, "practice")}>Quick practice <span>↗</span></button></section>
          <section className="stats-grid"><article className="stat-card"><div className="stat-top"><span className="stat-icon icon-mint">◷</span><span className="stat-trend">ON THIS DEVICE</span></div><div className="stat-number">{Math.floor(stats.completed / 60)}<span>h</span> {stats.completed % 60}<span>m</span></div><div className="stat-label">Practice time estimate</div><div className="mini-bars">{[32, 54, 45, 70, 50, 88, 62].map((height, index) => <i key={index} style={{ height: `${height}%` }} className={index === 5 ? "bar-highlight" : ""} />)}</div></article><article className="stat-card"><div className="stat-top"><span className="stat-icon icon-lilac">◎</span><span className="stat-caption">ALL SESSIONS</span></div><div className="stat-number">{accuracy}<span className="stat-unit">%</span></div><div className="stat-label">Answer accuracy</div><div className="thin-progress"><i style={{ width: `${accuracy}%` }} /></div><div className="stat-foot">{stats.correct} correct of {stats.completed} answered</div></article><article className="stat-card"><div className="stat-top"><span className="stat-icon icon-peach">✧</span><span className="stat-caption">YOUR MOMENTUM</span></div><div className="stat-number">{stats.streak} <span className="stat-unit">days</span></div><div className="stat-label">Study streak</div><div className="week-dots">{["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <span key={index} className={index < Math.min(stats.streak, 7) ? "done" : ""}>{index < stats.streak ? "✓" : day}</span>)}</div><div className="stat-foot">Progress stays in this browser</div></article></section>
          <section className="section-heading"><div><div className="eyebrow muted-eyebrow">PICK UP WHERE YOU LEFT OFF</div><h2>Your subjects</h2></div><label className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a subject or chapter" aria-label="Find a subject or chapter" /></label></section>
          <section className="subject-grid">{filteredSubjects.map((item) => <article className="subject-card" key={item.name}><div className="subject-card-top"><span className={`subject-symbol ${item.tone}`}>{item.icon}</span><span className="chapter-count">{item.chapters} chapters</span></div><h3>{item.name}</h3><div className="topic-row">↳ Next up: {item.next}</div><div className="subject-progress-label"><span>Study plan progress</span><strong>{item.progress}%</strong></div><div className="thin-progress subject-progress"><i style={{ width: `${item.progress}%` }} /></div><button className="text-action" onClick={() => { setSubject(item.name); showSection("My learning"); }}>Explore subject <span>→</span></button></article>)}{filteredSubjects.length === 0 && <div className="empty-state">No subjects match “{search}”. Try another search.</div>}</section>
          <section className="bottom-grid"><article className="daily-card"><div className="eyebrow muted-eyebrow">BUILD YOUR EXAM ROUTINE</div><h2>One focused session<br />at a time<span>.</span></h2><p>Practice with feedback, or try a timed mock test.</p><div className="button-row"><button className="dark-button" onClick={() => startQuiz(subject, "practice")}>Practice now →</button><button className="outline-button" onClick={() => startQuiz(subject, "test")}>Timed test ◷</button></div><div className="challenge-art" aria-hidden="true">✳</div></article><article className="plan-card"><div className="plan-header"><div><div className="eyebrow muted-eyebrow">YOUR PLAN</div><h2>On the agenda</h2></div><button className="calendar-button" onClick={() => showSection("Study planner")} aria-label="Open planner">▦</button></div>{plannerSeed.map((task) => <div className="agenda-item" key={task.id}><span className="agenda-time">{task.time}</span><span className={`agenda-line ${task.tone}`} /><span className="agenda-content"><strong>{task.title}</strong><small>{task.detail}</small></span></div>)}<button className="view-plan" onClick={() => showSection("Study planner")}>Open study planner <span>→</span></button></article></section>
        </>}
        {section === "My learning" && <section className="page-section"><div className="eyebrow muted-eyebrow">YOUR STUDY MAP</div><h1>My learning<span className="heading-period">.</span></h1><p className="page-lead">Choose a subject to practise sample concepts. Syllabus mapping is a starter, not a complete chapter catalogue.</p><div className="subject-tabs">{availableSubjects.map((name) => <button key={name} onClick={() => setSubject(name)} className={subject === name ? "selected" : ""}>{name}</button>)}</div><div className="learning-panel"><div className="learning-panel-head"><div><span className="subject-symbol mint">{subjectDetails.find((item) => item.name === subject)?.icon}</span><h2>{subject}</h2></div><button className="primary-button" onClick={() => startQuiz(subject, "practice")}>Practice this subject →</button></div><div className="chapter-list">{questions.filter((item) => item.subject === subject).map((item, index) => <div className="chapter-row" key={item.id}><span className="chapter-number">{String(index + 1).padStart(2, "0")}</span><div><strong>{item.chapter}</strong><small>{item.level} · Original practice question</small></div><button onClick={() => startQuiz(subject, "practice", [item])}>Study topic →</button></div>)}</div></div><p className="info-note">We’re growing the chapter-wise question bank. These sample questions are original practice material and are not official NCERT or exam questions.</p></section>}
        {section === "Practice tests" && <section className="page-section"><div className="eyebrow muted-eyebrow">PRACTISE WITH PURPOSE</div><h1>Practice tests<span className="heading-period">.</span></h1><p className="page-lead">Use practice mode for instant explanations or a timed test to simulate exam pressure. Your answers are saved locally.</p><div className="test-grid">{availableSubjects.map((name) => <article className="test-card" key={name}><span className="subject-symbol lilac">{subjectDetails.find((item) => item.name === name)?.icon}</span><div className="eyebrow muted-eyebrow">{questions.filter((item) => item.subject === name).length} SAMPLE QUESTIONS</div><h2>{name}</h2><p>Original concept checks with worked explanations.</p><div className="button-row"><button className="secondary-button" onClick={() => startQuiz(name, "practice")}>Practice</button><button className="primary-button" onClick={() => startQuiz(name, "test")}>Timed test ◷</button></div></article>)}</div><div className="info-note">Mock tests currently draw from the small included sample bank. Full-length exam blueprints, marking schemes, and syllabus coverage still need to be added and reviewed.</div></section>}
        {section === "Previous papers" && <section className="page-section"><div className="eyebrow muted-eyebrow">OFFICIAL SOURCES</div><h1>Previous papers<span className="heading-period">.</span></h1><p className="page-lead">Find papers and notices at the official exam authorities. We link to the source rather than republishing copyrighted or unverified papers.</p><div className="source-list"><a className="source-card" href="https://jeemain.nta.nic.in/" target="_blank" rel="noreferrer"><span className="source-icon">↗</span><div><strong>JEE Main · National Testing Agency</strong><small>Official examination portal and notices</small></div><span>Open source ↗</span></a><a className="source-card" href="https://jeeadv.ac.in/" target="_blank" rel="noreferrer"><span className="source-icon">↗</span><div><strong>JEE Advanced · Official portal</strong><small>Question papers and answer keys published by the organizing institute</small></div><span>Open source ↗</span></a><a className="source-card" href="https://neet.nta.nic.in/" target="_blank" rel="noreferrer"><span className="source-icon">↗</span><div><strong>NEET (UG) · National Testing Agency</strong><small>Official examination portal, notices, and candidate resources</small></div><span>Open source ↗</span></a><a className="source-card" href="https://cbseacademic.nic.in/" target="_blank" rel="noreferrer"><span className="source-icon">↗</span><div><strong>CBSE Academic</strong><small>Curriculum, sample question papers, and marking schemes</small></div><span>Open source ↗</span></a></div><div className="info-note">Official sites can reorganize their archives. Check each portal for the latest availability, year, and answer-key status. This app does not claim that linked materials are reproduced here.</div></section>}
        {section === "Saved questions" && <section className="page-section"><div className="eyebrow muted-eyebrow">YOUR PERSONAL COLLECTION</div><h1>Saved questions<span className="heading-period">.</span></h1><p className="page-lead">Questions you bookmark are stored in this browser only.</p>{savedQuestions.length ? <div className="saved-list">{savedQuestions.map((item) => <article className="saved-card" key={item.id}><div className="saved-card-top"><span>{item.subject} · {item.chapter}</span><button className="quiet-button saved" onClick={() => toggleSaved(item.id)}>♥ Remove</button></div><h2>{item.prompt}</h2><p>{item.explanation}</p><button className="text-action" onClick={() => startQuiz(item.subject, "practice", [item])}>Practise this question →</button></article>)}</div> : <div className="empty-panel"><span>♡</span><h2>No saved questions yet</h2><p>Save a question while practising and it will appear here.</p><button className="primary-button" onClick={() => showSection("Practice tests")}>Browse practice tests →</button></div>}</section>}
        {section === "Study planner" && <section className="page-section"><div className="eyebrow muted-eyebrow">A ROUTINE THAT WORKS FOR YOU</div><h1>Study planner<span className="heading-period">.</span></h1><p className="page-lead">A simple daily checklist. Tick tasks off as you finish; this plan is saved on your device.</p><div className="planner-panel"><div className="planner-date"><span>YOUR SAMPLE PLAN</span><strong>Today</strong><small>Adjust this starter routine to your schedule.</small></div>{plannerSeed.map((task) => { const done = stats.completedTasks.includes(task.id); return <button key={task.id} className={`planner-task ${done ? "task-done" : ""}`} onClick={() => setStats((old) => ({ ...old, completedTasks: done ? old.completedTasks.filter((id) => id !== task.id) : [...old.completedTasks, task.id] }))}><span className="agenda-time">{task.time}</span><span className={`agenda-line ${task.tone}`} /><span className="agenda-content"><strong>{task.title}</strong><small>{task.detail}</small></span><span className="task-check">{done ? "✓" : "○"}</span></button>; })}</div><button className="text-action planner-practice" onClick={() => startQuiz(subject, "practice")}>Add a practice session →</button></section>}
        <footer className="footer"><span>Made for learners who keep showing up. <b>✳</b></span><span>Udaan · Free to learn, at your own pace</span></footer>
      </div>
    </section>
    {quizOpen && renderQuiz()}
  </main>;
}
