"use client";

import { useState } from "react";
import { TermChip } from "@/components/molecules/TermChip/TermChip";
import { tp } from "@/lib/typograph";
import styles from "./LessonTerms.module.css";

/*
  Организм «Термины урока» (Figma 725:9602): плашки терминов и определение выбранного.
  Нажатие на термин меняет определение. [плашки через 8] 16 [определение: термин Body accent / 4 / текст Small].

  Пример: <LessonTerms terms={[{ term: "Участок", definition: "…" }]} initial={1} />
*/

type Term = { term: string; definition: string };

type LessonTermsProps = {
  terms: readonly Term[];
  /** Какой термин открыт сначала */
  initial?: number;
};

export function LessonTerms({ terms, initial = 0 }: LessonTermsProps) {
  const [current, setCurrent] = useState(initial);
  const open = terms[current];
  return (
    <div className={styles.terms}>
      <div className={styles.chips}>
        {terms.map((t, i) => (
          <TermChip key={t.term} selected={i === current} onClick={() => setCurrent(i)}>
            {t.term}
          </TermChip>
        ))}
      </div>
      <div className={styles.definition} aria-live="polite">
        <p className="t-body-accent">{open.term}</p>
        <p className={`t-small ${styles.text}`}>{tp(open.definition)}</p>
      </div>
    </div>
  );
}
