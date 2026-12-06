import React from "react";

export const Questions: React.FC = () => {
  return (
    // START: Questions section wording - wording also repeated in index.html
    <section
      className="questions"
      data-component="questions"
      aria-labelledby="questions-title"
    >
      <h2 id="questions-title">Questions</h2>

      <div className="questions-container">
        <div className="question-card" data-variant="card">
          <h3>What is Form trial?</h3>
          <p>A small test project made with Foreman's New project form.</p>
        </div>
        <div className="question-card" data-variant="card">
          <h3>Who is it for?</h3>
          <p>Didi, to check that Foreman's flows work end to end.</p>
        </div>
        <div className="question-card" data-variant="card">
          <h3>Is it a real product?</h3>
          <p>No. It is a throwaway project and may be deleted at any time.</p>
        </div>
      </div>
    </section>
    // END: Questions section wording
  );
};
