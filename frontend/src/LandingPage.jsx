import React, { useState } from 'react';
import './landing.css';

const questions = [
  {
    label: 'How much notice do I need to give?',
    answer: "At least 60 days' written notice before you plan to move out.",
    source: 'Page 4 · Section 8.2',
    clause: 2,
  },
  {
    label: 'When do I get my deposit back?',
    answer: 'Within 30 days of the final inspection, minus any agreed deductions.',
    source: 'Page 4 · Section 8.3',
    clause: 3,
  },
  {
    label: 'Can I leave early?',
    answer: "Only with the landlord's written consent, plus a fee of one month's rent.",
    source: 'Page 4 · Section 8.4',
    clause: 4,
  },
];

function Header() {
  return (
    <header className="landing-header">
      <a className="landing-brand" href="/" aria-label="DocChat home">
        <span className="landing-brand-mark" aria-hidden="true">D</span>
        <span>docchat</span>
      </a>
      <nav aria-label="Main navigation" className="landing-nav">
        <a href="#try">Try it</a>
        <a href="#why">Why DocChat</a>
        <a href="/?auth=signin">Sign in</a>
        <a className="landing-nav-cta" href="/?auth=signup">Get started</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="landing-hero">
      <div className="landing-hero-inner">
        <h1>Don't skim it.<br /><span>Ask it.</span></h1>
        <div className="landing-hero-bottom">
          <p>DocChat turns your documents into a conversation. Ask in plain English and see the passage behind every answer.</p>
          <div className="landing-actions">
            <a className="landing-button landing-button-primary" href="/?auth=signup">Create an account →</a>
            <a className="landing-button landing-button-outline" href="#try">Try the sample ↓</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function DocumentDemo() {
  const [picked, setPicked] = useState(0);
  const current = questions[picked];
  return (
    <section className="landing-demo" id="try" aria-label="Interactive document sample">
      <article className="demo-paper">
        <div className="demo-paper-meta"><span>Sample lease agreement</span><span>Page 4</span></div>
        <h2>8. Ending the tenancy</h2>
        {[1, 2, 3, 4].map((clause) => (
          <p className={`demo-clause${current.clause === clause ? ' is-highlighted' : ''}`} key={clause}>
            {clause === 1 && '8.1 Either party may end this agreement after the initial term of twelve months.'}
            {clause === 2 && "8.2 The tenant must give at least 60 days' written notice before the intended move-out date."}
            {clause === 3 && '8.3 The deposit is returned within 30 days of the final inspection, less any agreed deductions.'}
            {clause === 4 && "8.4 Early termination requires the written consent of the landlord and a fee of one month's rent."}
          </p>
        ))}
      </article>
      <div className="demo-chat">
        <h2>Pick a question</h2>
        <div className="demo-questions">
          {questions.map((question, index) => (
            <button
              aria-pressed={picked === index}
              className={`demo-question${picked === index ? ' is-selected' : ''}`}
              key={question.label}
              onClick={() => setPicked(index)}
              type="button"
            >{question.label}</button>
          ))}
        </div>
        <div className="demo-answer" aria-live="polite" aria-atomic="true">
          <p>{current.answer}</p>
          <span className="demo-source">{current.source}</span>
        </div>
        <p className="demo-note">Interactive sample with an illustrative document.</p>
      </div>
    </section>
  );
}

function FeatureRows() {
  const features = [
    ['Shows its source', 'Every answer points back to the page and section, so you can read the original wording yourself.'],
    ['Speaks plain English', 'No search syntax or guessing keywords. Ask a question, then ask the follow-up.'],
    ['Remembers your place', 'Sign in and pick up your documents and conversations where you left them.'],
  ];
  return (
    <section className="landing-features" id="why">
      <h2>An answer is only useful if you can check it.</h2>
      <div className="landing-feature-rows">
        {features.map(([title, description]) => (
          <article className="landing-feature-row" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="landing-cta">
      <h2>Open a file.<br />Start talking.</h2>
      <a className="landing-button landing-button-light" href="/?auth=signup">Create an account →</a>
    </section>
  );
}

function Footer() {
  return <footer className="landing-footer"><span>© 2026 DocChat</span><span>Your documents, in conversation</span></footer>;
}

export default function LandingPage() {
  return (
    <div className="landing-page">
      <div className="landing-dark-top">
        <Header />
        <Hero />
      </div>
      <main>
        <DocumentDemo />
        <FeatureRows />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
