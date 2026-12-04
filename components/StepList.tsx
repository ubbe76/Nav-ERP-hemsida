import type { ReactNode } from "react";
import { CodeBlock } from "./CodeBlock";
import styles from "./StepList.module.css";

// Numbered steps with an optional command to copy — Kom igång and every guide
// under /guider/. `text` is one paragraph (inline content); `more` takes block
// content (lists, further commands) after the command.
export interface Step {
  title: string;
  text: ReactNode;
  code?: string;
  codeLabel?: string;
  more?: ReactNode;
}

export function StepList({ steps, label, className }: { steps: Step[]; label: string; className?: string }) {
  return (
    <ol className={[styles.steps, className].filter(Boolean).join(" ")} aria-label={label}>
      {steps.map((step, i) => (
        <li key={step.title} className={styles.step}>
          <span className={styles.number} aria-hidden>
            {i + 1}
          </span>
          <div className={styles.stepBody}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            {step.code && <CodeBlock code={step.code} label={step.codeLabel} />}
            {step.more && <div className={styles.more}>{step.more}</div>}
          </div>
        </li>
      ))}
    </ol>
  );
}
