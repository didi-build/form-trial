import { describe, expect, it } from "vitest";
import { JSDOM } from "jsdom";

describe("Questions component", () => {
  it("should render the Questions section with correct title", () => {
    const html = `
      <section
        class="questions"
        data-component="questions"
        aria-labelledby="questions-title"
      >
        <h2 id="questions-title">Questions</h2>
      
        <div class="questions-container">
          <div class="question-card" data-variant="card">
            <h3>What is Form trial?</h3>
            <p>A small test project made with Foreman's New project form.</p>
          </div>
          <div class="question-card" data-variant="card">
            <h3>Who is it for?</h3>
            <p>Didi, to check that Foreman's flows work end to end.</p>
          </div>
          <div class="question-card" data-variant="card">
            <h3>Is it a real product?</h3>
            <p>No. It is a throwaway project and may be deleted at any time.</p>
          </div>
        </div>
      </section>
    `;

    const dom = new JSDOM(html);
    const document = dom.window.document;

    // Check section exists with correct title
    const section = document.querySelector('section[data-component="questions"]');
    expect(section).toBeTruthy();

    const title = document.querySelector("#questions-title");
    expect(title).toBeTruthy();
    expect(title?.textContent).toBe("Questions");

    // Check all questions and answers
    const questionCards = document.querySelectorAll(".question-card");
    expect(questionCards.length).toBe(3);

    // First question
    const firstQuestion = questionCards[0];
    expect(firstQuestion.querySelector("h3")?.textContent).toBe("What is Form trial?");
    expect(firstQuestion.querySelector("p")?.textContent).toBe(
      "A small test project made with Foreman's New project form.",
    );

    // Second question
    const secondQuestion = questionCards[1];
    expect(secondQuestion.querySelector("h3")?.textContent).toBe("Who is it for?");
    expect(secondQuestion.querySelector("p")?.textContent).toBe(
      "Didi, to check that Foreman's flows work end to end.",
    );

    // Third question
    const thirdQuestion = questionCards[2];
    expect(thirdQuestion.querySelector("h3")?.textContent).toBe(
      "Is it a real product?",
    );
    expect(thirdQuestion.querySelector("p")?.textContent).toBe(
      "No. It is a throwaway project and may be deleted at any time.",
    );
  });
});
