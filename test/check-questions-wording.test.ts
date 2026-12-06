import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { spawnSync } from "child_process";

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const scriptPath = path.join(__dirname, "..", "scripts", "check-questions-wording.mjs");

describe("check-questions-wording script", () => {
  it("should pass when both files have matching wording", () => {
    // Create temporary files with matching content
    const tempDir = fs.mkdtempSync("/tmp/check-questions-test-");
    try {
      const indexPath = path.join(tempDir, "index.html");
      const componentPath = path.join(tempDir, "Questions.tsx");

      const indexContent = `
<!DOCTYPE html>
<html>
<body>
<!-- START: Questions section wording - wording must match components/questions/Questions.tsx -->
<section>
  <h2>Questions</h2>
  <div>
    <div>
      <h3>What is Form trial?</h3>
      <p>A small test project made with Foreman's New project form.</p>
    </div>
    <div>
      <h3>Who is it for?</h3>
      <p>Didi, to check that Foreman's flows work end to end.</p>
    </div>
    <div>
      <h3>Is it a real product?</h3>
      <p>No. It is a throwaway project and may be deleted at any time.</p>
    </div>
  </div>
</section>
<!-- END: Questions section wording -->
</body>
</html>`;

      const componentContent = `
import React from 'react';

const Questions = () => {
  // START: Questions section wording - wording also repeated in index.html
  return (
    <section>
      <h2>Questions</h2>
      <div>
        <div>
          <h3>What is Form trial?</h3>
          <p>A small test project made with Foreman's New project form.</p>
        </div>
        <div>
          <h3>Who is it for?</h3>
          <p>Didi, to check that Foreman's flows work end to end.</p>
        </div>
        <div>
          <h3>Is it a real product?</h3>
          <p>No. It is a throwaway project and may be deleted at any time.</p>
        </div>
      </div>
    </section>
  );
  // END: Questions section wording
};

export default Questions;
`;

      fs.writeFileSync(indexPath, indexContent);
      fs.writeFileSync(componentPath, componentContent);

      // Run the script with modified paths
      const result = spawnSync("node", [scriptPath], {
        env: {
          ...process.env,
          INDEX_PATH: indexPath,
          COMPONENT_PATH: componentPath,
        },
        cwd: path.dirname(scriptPath),
      });

      expect(result.status).toBe(0);
      expect(result.stdout.toString()).toContain("Questions wording is consistent");
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it("should fail when index.html has different wording", () => {
    // Create temporary files with mismatched content
    const tempDir = fs.mkdtempSync("/tmp/check-questions-test-");
    try {
      const indexPath = path.join(tempDir, "index.html");
      const componentPath = path.join(tempDir, "Questions.tsx");

      const indexContent = `
<!DOCTYPE html>
<html>
<body>
<!-- START: Questions section wording - wording must match components/questions/Questions.tsx -->
<section>
  <h2>Questions</h2>
  <div>
    <div>
      <h3>Different question?</h3>
      <p>Different answer.</p>
    </div>
  </div>
</section>
<!-- END: Questions section wording -->
</body>
</html>`;

      const componentContent = `
import React from 'react';

const Questions = () => {
  // START: Questions section wording - wording also repeated in index.html
  return (
    <section>
      <h2>Questions</h2>
      <div>
        <div>
          <h3>What is Form trial?</h3>
          <p>A small test project made with Foreman's New project form.</p>
        </div>
        <div>
          <h3>Who is it for?</h3>
          <p>Didi, to check that Foreman's flows work end to end.</p>
        </div>
        <div>
          <h3>Is it a real product?</h3>
          <p>No. It is a throwaway project and may be deleted at any time.</p>
        </div>
      </div>
    </section>
  );
  // END: Questions section wording
};

export default Questions;
`;

      fs.writeFileSync(indexPath, indexContent);
      fs.writeFileSync(componentPath, componentContent);

      // Run the script with modified paths
      const result = spawnSync("node", [scriptPath], {
        env: {
          ...process.env,
          INDEX_PATH: indexPath,
          COMPONENT_PATH: componentPath,
        },
        cwd: path.dirname(scriptPath),
      });

      expect(result.status).toBe(1);
      expect(result.stderr.toString()).toContain("Wording mismatch detected");
      expect(result.stderr.toString()).toContain("index.html");
      expect(result.stderr.toString()).toContain("Questions.tsx");
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it("should fail when Questions.tsx has different wording", () => {
    // Create temporary files with mismatched content
    const tempDir = fs.mkdtempSync("/tmp/check-questions-test-");
    try {
      const indexPath = path.join(tempDir, "index.html");
      const componentPath = path.join(tempDir, "Questions.tsx");

      const indexContent = `
<!DOCTYPE html>
<html>
<body>
<!-- START: Questions section wording - wording must match components/questions/Questions.tsx -->
<section>
  <h2>Questions</h2>
  <div>
    <div>
      <h3>What is Form trial?</h3>
      <p>A small test project made with Foreman's New project form.</p>
    </div>
    <div>
      <h3>Who is it for?</h3>
      <p>Didi, to check that Foreman's flows work end to end.</p>
    </div>
    <div>
      <h3>Is it a real product?</h3>
      <p>No. It is a throwaway project and may be deleted at any time.</p>
    </div>
  </div>
</section>
<!-- END: Questions section wording -->
</body>
</html>`;

      const componentContent = `
import React from 'react';

const Questions = () => {
  // START: Questions section wording - wording also repeated in index.html
  return (
    <section>
      <h2>Questions</h2>
      <div>
        <div>
          <h3>Different question?</h3>
          <p>Different answer.</p>
        </div>
      </div>
    </section>
  );
  // END: Questions section wording
};

export default Questions;
`;

      fs.writeFileSync(indexPath, indexContent);
      fs.writeFileSync(componentPath, componentContent);

      // Run the script with modified paths
      const result = spawnSync("node", [scriptPath], {
        env: {
          ...process.env,
          INDEX_PATH: indexPath,
          COMPONENT_PATH: componentPath,
        },
        cwd: path.dirname(scriptPath),
      });

      expect(result.status).toBe(1);
      expect(result.stderr.toString()).toContain("Wording mismatch detected");
      expect(result.stderr.toString()).toContain("index.html");
      expect(result.stderr.toString()).toContain("Questions.tsx");
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it("should fail when markers are missing in index.html", () => {
    // Create temporary files with missing markers
    const tempDir = fs.mkdtempSync("/tmp/check-questions-test-");
    try {
      const indexPath = path.join(tempDir, "index.html");
      const componentPath = path.join(tempDir, "Questions.tsx");

      const indexContent = `
<!DOCTYPE html>
<html>
<body>
<section>
  <h2>Questions</h2>
</section>
</body>
</html>`;

      const componentContent = `
import React from 'react';

const Questions = () => {
  // START: Questions section wording - wording also repeated in index.html
  return (
    <section>
      <h2>Questions</h2>
    </section>
  );
  // END: Questions section wording
};

export default Questions;
`;

      fs.writeFileSync(indexPath, indexContent);
      fs.writeFileSync(componentPath, componentContent);

      // Run the script with modified paths
      const result = spawnSync("node", [scriptPath], {
        env: {
          ...process.env,
          INDEX_PATH: indexPath,
          COMPONENT_PATH: componentPath,
        },
        cwd: path.dirname(scriptPath),
      });

      expect(result.status).toBe(1);
      expect(result.stderr.toString()).toContain("Missing markers in");
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });
});
