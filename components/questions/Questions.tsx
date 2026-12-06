import "./Questions.css";

export interface QuestionsProps {
  title?: string;
  questions?: Array<{
    id: string;
    question: string;
    answer: string;
  }>;
}

// START: Questions section wording - wording also repeated in index.html
export function Questions({
  title = "Questions",
  questions = [
    {
      id: "what-is-form-trial",
      question: "What is Form trial?",
      answer: "A small test project made with Foreman's New project form.",
    },
    {
      id: "who-is-it-for",
      question: "Who is it for?",
      answer: "Didi, to check that Foreman's flows work end to end.",
    },
    {
      id: "is-it-a-real-product",
      question: "Is it a real product?",
      answer: "No. It is a throwaway project and may be deleted at any time.",
    },
  ],
}: QuestionsProps) {
  return (
    <section
      className="questions"
      data-component="questions"
      aria-labelledby="questions-title"
    >
      <h2 id="questions-title">{title}</h2>

      <div className="questions-container">
        {questions.map((qa) => (
          <div className="question-card" key={qa.id} data-variant="card">
            <h3>{qa.question}</h3>
            <p>{qa.answer}</p>
          </div>
        ))}
      </div>
    </section>
    // END: Questions section wording
  );
}
