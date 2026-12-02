import "./Questions.css";

export interface QuestionsProps {
  title?: string;
  questions?: Array<{
    question: string;
    answer: string;
  }>;
}

export function Questions({
  title = "Questions",
  questions = [
    {
      question: "What is Form trial?",
      answer: "A small test project made with Foreman's New project form.",
    },
    {
      question: "Who is it for?",
      answer: "Didi, to check that Foreman's flows work end to end.",
    },
    {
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
        {questions.map((qa, index) => (
          <div className="question-card" key={index} data-variant="card">
            <h3>{qa.question}</h3>
            <p>{qa.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
