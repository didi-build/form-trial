import "./HowItWorks.css";

export interface HowItWorksProps {
  title?: string;
  steps?: Array<{
    number: number;
    title: string;
    description: string;
  }>;
}

export function HowItWorks({
  title = "How it works",
  steps = [
    {
      number: 1,
      title: "Create your form",
      description:
        "Build custom forms with our intuitive drag-and-drop interface. No coding required.",
    },
    {
      number: 2,
      title: "Share and collect",
      description: "Send your form to respondents and gather responses in real-time.",
    },
    {
      number: 3,
      title: "Analyze insights",
      description:
        "Get actionable insights from your data with automated reports and visualizations.",
    },
  ],
}: HowItWorksProps) {
  return (
    <div className="how-it-works" data-component="how-it-works">
      <h2>{title}</h2>
      <div className="steps">
        {steps.map((step) => (
          <div className="step" key={step.number} data-variant="centered-circles">
            <div className="step-number">{step.number}</div>
            <div className="step-content">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
