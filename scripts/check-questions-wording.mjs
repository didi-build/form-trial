#!/usr/bin/env node

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// File paths - allow override via environment variables for testing
const indexPath = process.env.INDEX_PATH || path.join(__dirname, "..", "index.html");
const componentPath =
  process.env.COMPONENT_PATH ||
  path.join(__dirname, "..", "components", "questions", "Questions.tsx");

/**
 * Extract questions content from index.html
 * Returns an object with title and questions array
 */
function extractFromIndex() {
  const content = fs.readFileSync(indexPath, "utf8");

  const START_MARKER = "<!-- START: Questions section wording";
  const END_MARKER = "<!-- END: Questions section wording -->";

  const startIndex = content.indexOf(START_MARKER);
  const endIndex = content.indexOf(END_MARKER);

  if (startIndex === -1 || endIndex === -1) {
    throw new Error(`Missing markers in ${indexPath}`);
  }

  // Extract the section between markers
  const section = content.substring(startIndex, endIndex + END_MARKER.length);

  // Extract the title (h2 content)
  const titleMatch = section.match(/<h2[^>]*>([^<]+)<\/h2>/i);
  const title = titleMatch ? titleMatch[1].trim() : "";

  // Extract questions and answers
  const questions = [];
  const questionMatches = section.matchAll(
    /<h3[^>]*>([^<]+)<\/h3>\s*<p[^>]*>([^<]+)<\/p>/gi,
  );

  for (const match of questionMatches) {
    questions.push({
      question: match[1].trim(),
      answer: match[2].trim(),
    });
  }

  return {
    title,
    questions,
  };
}

/**
 * Extract questions content from Questions.tsx
 * Returns an object with title and questions array
 */
function extractFromComponent() {
  const content = fs.readFileSync(componentPath, "utf8");

  const START_MARKER = "// START: Questions section wording";
  const END_MARKER = "// END: Questions section wording";

  const startIndex = content.indexOf(START_MARKER);
  const endIndex = content.indexOf(END_MARKER);

  if (startIndex === -1 || endIndex === -1) {
    throw new Error(`Missing markers in ${componentPath}`);
  }

  // Extract the section between markers
  const section = content.substring(startIndex, endIndex + END_MARKER.length);

  // Extract the title (h2 content)
  let title = "";
  const titleMatch = section.match(/<h2[^>]*id="questions-title"[^>]*>([^<]+)<\/h2>/i);
  if (titleMatch) {
    title = titleMatch[1].trim();
  } else {
    // Fallback for simpler h2 match
    const simpleTitleMatch = section.match(/<h2[^>]*>([^<]+)<\/h2>/i);
    title = simpleTitleMatch ? simpleTitleMatch[1].trim() : "";
  }

  // For JSX, we need to get the actual title value from the props
  if (title.includes("{title}")) {
    const titlePropMatch = content.match(/title = "([^"]+)"/);
    if (titlePropMatch) {
      title = titlePropMatch[1];
    }
  }

  // Extract questions and answers
  const questions = [];
  // Match the actual JSX structure with mapped questions
  const questionObjects = section.match(/question: "([^"]+)",\s*answer: "([^"]+)"/g);

  if (questionObjects) {
    for (const obj of questionObjects) {
      const questionMatch = obj.match(/question: "([^"]+)"/);
      const answerMatch = obj.match(/answer: "([^"]+)"/);
      if (questionMatch && answerMatch) {
        questions.push({
          question: questionMatch[1],
          answer: answerMatch[1],
        });
      }
    }
  }

  return {
    title,
    questions,
  };
}

/**
 * Compare two questions objects for equality
 */
function questionsEqual(q1, q2) {
  // Compare titles
  if (q1.title !== q2.title) {
    return false;
  }

  // Compare number of questions
  if (q1.questions.length !== q2.questions.length) {
    return false;
  }

  // Compare each question and answer
  for (let i = 0; i < q1.questions.length; i++) {
    if (
      q1.questions[i].question !== q2.questions[i].question ||
      q1.questions[i].answer !== q2.questions[i].answer
    ) {
      return false;
    }
  }

  return true;
}

try {
  const indexQuestions = extractFromIndex();
  const componentQuestions = extractFromComponent();

  // Compare the extracted content
  if (!questionsEqual(indexQuestions, componentQuestions)) {
    console.error("❌ Wording mismatch detected!");
    console.error("");
    console.error(`File 1: ${indexPath}`);
    console.error(`File 2: ${componentPath}`);
    console.error("");

    console.error("Index content:");
    console.error(`  Title: ${indexQuestions.title}`);
    indexQuestions.questions.forEach((q, i) => {
      console.error(`  Q${i + 1}: ${q.question}`);
      console.error(`  A${i + 1}: ${q.answer}`);
    });

    console.error("");
    console.error("Component content:");
    console.error(`  Title: ${componentQuestions.title}`);
    componentQuestions.questions.forEach((q, i) => {
      console.error(`  Q${i + 1}: ${q.question}`);
      console.error(`  A${i + 1}: ${q.answer}`);
    });

    console.error("");
    console.error("The Questions section wording must be identical in both files.");
    console.error(
      "Please ensure both files have the same content between their markers.",
    );
    process.exit(1);
  }

  console.log(
    "✅ Questions wording is consistent between index.html and Questions.tsx",
  );
  process.exit(0);
} catch (error) {
  console.error(`❌ Error: ${error.message}`);
  process.exit(1);
}
